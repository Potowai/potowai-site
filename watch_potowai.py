#!/usr/bin/env python3
"""Watch Gmail INBOX for replies to potowai.tech outreach emails.

Detects new replies from the 39 prospects contacted, fetches the full email
body, and pushes it to NTFY so it can be read even if the email client is broken.

Usage:
    python3 watch_potowai.py            # one check
    python3 watch_potowai.py --loop 5   # every 5 minutes
    python3 watch_potowai.py --baseline # mark current as seen, no notify
"""
import argparse
import email
import imaplib
import json
import os
import re
import sys
import time
import urllib.request
from datetime import datetime
from email.header import decode_header
from email.utils import parseaddr

HERE = os.path.dirname(os.path.abspath(__file__))
MAIL_ENV = "/home/user/.config/marius/mail.env"
NOTIFY_ENV = "/home/user/.config/marius/notify.env"
STATE_FILE = os.path.join(HERE, "watch_potowai_state.json")
SEND_LOG = os.path.join(HERE, "send_log.jsonl")
NTFY_URL = "https://ntfy.sh"


def creds():
    vals = {}
    with open(MAIL_ENV) as f:
        for line in f:
            if "=" in line and not line.startswith("#"):
                k, v = line.strip().split("=", 1)
                vals[k] = v.strip().strip('"').strip("'")
    return vals["MAIL_ADDRESS"], vals["MAIL_APP_PASSWORD"]


def ntfy_topic():
    if not os.path.exists(NOTIFY_ENV):
        return None
    with open(NOTIFY_ENV) as f:
        for line in f:
            if line.startswith("NTFY_TOPIC="):
                return line.strip().split("=", 1)[1]
    return None


def contacted_addresses():
    out = set()
    if os.path.exists(SEND_LOG):
        for line in open(SEND_LOG):
            line = line.strip()
            if not line:
                continue
            try:
                r = json.loads(line)
                if r.get("status") == 200 and r.get("email"):
                    out.add(r["email"].lower())
            except Exception:
                pass
    return sorted(out)


def decoded(raw):
    if not raw:
        return ""
    return "".join(s.decode(enc or "utf-8", "ignore") if isinstance(s, bytes) else s
                   for s, enc in decode_header(raw))


def load_state():
    if os.path.exists(STATE_FILE):
        with open(STATE_FILE) as f:
            return json.load(f)
    return {"seen_uids": [], "last_check": None}


def save_state(state):
    with open(STATE_FILE, "w") as f:
        json.dump(state, f, indent=2)


def extract_body(msg):
    body = ""
    if msg.is_multipart():
        for part in msg.walk():
            ct = part.get_content_type()
            if ct == "text/plain":
                try:
                    body = part.get_payload(decode=True).decode(
                        part.get_content_charset() or "utf-8", "ignore")
                except Exception:
                    body = ""
                break
        if not body:
            for part in msg.walk():
                if part.get_content_type() == "text/html":
                    try:
                        import html.parser
                        raw = part.get_payload(decode=True).decode(
                            part.get_content_charset() or "utf-8", "ignore")
                        # Strip tags
                        body = re.sub(r"<[^>]+>", " ", raw)
                        body = re.sub(r"\s+", " ", body).strip()
                    except Exception:
                        body = ""
                    break
    else:
        try:
            body = msg.get_payload(decode=True).decode(msg.get_content_charset() or "utf-8", "ignore")
        except Exception:
            body = ""
    return re.sub(r"\s+", " ", body).strip()


def notify_ntfy(title, message):
    topic = ntfy_topic()
    if not topic:
        print("NTFY_TOPIC non configure", file=sys.stderr)
        return False
    safe_title = title.encode("ascii", "ignore").decode("ascii") or "Potowai reply"
    # NTFY limit ~4KB per message; truncate body if needed
    max_body = 3800
    if len(message) > max_body:
        message = message[:max_body] + "\n\n[... message tronque pour NTFY. Voir Gmail pour le contenu complet.]"
    try:
        req = urllib.request.Request(f"{NTFY_URL}/{topic}",
                                     data=message.encode("utf-8"),
                                     headers={"Title": safe_title, "Priority": "high", "Tags": "email,reply"},
                                     method="POST")
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status == 200
    except Exception as exc:
        print("Erreur ntfy:", type(exc).__name__, str(exc)[:200], file=sys.stderr)
        return False


def check_once(baseline=False):
    user, password = creds()
    addresses = contacted_addresses()
    state = load_state()
    seen = set(state.get("seen_uids", []))

    mail = imaplib.IMAP4_SSL("imap.gmail.com", 993)
    try:
        mail.login(user, password)
        mail.select("INBOX")

        # Search for emails from contacted addresses
        nums = set()
        for addr in addresses:
            typ, data = mail.search(None, "FROM", addr)
            if typ == "OK" and data and data[0]:
                nums.update(data[0].split())
        # Also search by subject containing "A quick idea"
        typ, data = mail.search(None, "SUBJECT", '"A quick idea"')
        if typ == "OK" and data and data[0]:
            nums.update(data[0].split())
        # Also search by subject containing "Une idée"
        typ, data = mail.search(None, "SUBJECT", '"Une idee"')
        if typ == "OK" and data and data[0]:
            nums.update(data[0].split())

        found, new_rows = [], []
        for num in sorted(nums, key=int):
            typ, data = mail.fetch(num, "(UID BODY.PEEK[])")
            raw, uid = None, None
            for part in data:
                if isinstance(part, tuple):
                    raw = part[1]
                    m = re.search(rb"UID (\d+)", part[0])
                    if m:
                        uid = int(m.group(1))
                    break
            if raw is None:
                continue
            msg = email.message_from_bytes(raw)
            frm = decoded(msg.get("From", ""))
            subj = decoded(msg.get("Subject", ""))
            date = msg.get("Date", "")
            body = extract_body(msg)
            found.append(uid)
            if uid in seen:
                continue
            # Only notify for replies (not our own sent emails)
            # Check if it's a reply (Re: in subject or from a prospect)
            is_reply = subj.lower().startswith("re:") or parseaddr(frm)[1].lower() in [a.lower() for a in addresses]
            if not is_reply:
                seen.add(uid)
                continue
            new_rows.append((uid, frm, subj, date, body))

        state["seen_uids"] = sorted(set(found) if baseline else seen | set(found))
        state["last_check"] = datetime.now().isoformat(timespec="seconds")
        save_state(state)

        print(f"[{state['last_check']}] {len(nums)} message(s) matches, {len(new_rows)} nouveau(x)")
        for uid, frm, subj, date, body in new_rows:
            addr = parseaddr(frm)[1]
            title = f"Reply: {subj[:60]}"
            message = (
                f"De: {frm}\n"
                f"Date: {date}\n"
                f"Sujet: {subj}\n"
                f"\n--- Contenu ---\n\n{body}\n\n"
                f"---\n"
                f"Reponds a {addr}"
            )
            if not baseline:
                ok = notify_ntfy(title, message)
                print(f"  [{'NTFY OK' if ok else 'NTFY FAIL'}] {frm} | {subj[:60]}")
                print(f"    Body: {body[:200]}...")
            else:
                print(f"  [baseline] {frm} | {subj[:60]}")
        return new_rows
    finally:
        try:
            mail.logout()
        except Exception:
            pass


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--baseline", action="store_true", help="mark current as seen, no notify")
    ap.add_argument("--loop", type=int, metavar="MINUTES", help="run continuously")
    args = ap.parse_args()
    if args.loop:
        while True:
            try:
                check_once(baseline=args.baseline)
            except Exception as exc:
                print("Erreur watcher:", type(exc).__name__, str(exc)[:300], file=sys.stderr)
            time.sleep(args.loop * 60)
    else:
        check_once(baseline=args.baseline)


if __name__ == "__main__":
    main()