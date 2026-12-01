#!/usr/bin/env python3
"""Watch Resend inbox for replies to potowai.tech outreach emails.

Polls the Resend Receiving API for new emails to bonjour@potowai.tech,
fetches the full body, and pushes it to NTFY so it can be read even if the
email client is broken ("RAW non lisible" / "URLError").

Usage:
    python3 watch_potowai_resend.py              # one check
    python3 watch_potowai_resend.py --loop 5     # every 5 minutes
    python3 watch_potowai_resend.py --baseline   # mark current as seen, no notify
"""
import argparse
import json
import os
import re
import sys
import time
import urllib.request
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
RESEND_KEY_FILE = "/home/user/.config/marius/resend_key"  # optional: store key here
NOTIFY_ENV = "/home/user/.config/marius/notify.env"
STATE_FILE = os.path.join(HERE, "watch_potowai_resend_state.json")
NTFY_URL = "https://ntfy.sh"

# The Resend API key (re_...) — read from env or file
def get_resend_key():
    key = os.environ.get("RESEND_API_KEY", "")
    if key:
        return key
    if os.path.exists(RESEND_KEY_FILE):
        with open(RESEND_KEY_FILE) as f:
            for line in f:
                if line.strip():
                    return line.strip()
    # Try to read from the browser-created key (stored in a temp file)
    tmp = "/tmp/opencode/resend_key.txt"
    if os.path.exists(tmp):
        return open(tmp).read().strip()
    return None


def ntfy_topic():
    if not os.path.exists(NOTIFY_ENV):
        return None
    with open(NOTIFY_ENV) as f:
        for line in f:
            if line.startswith("NTFY_TOPIC="):
                return line.strip().split("=", 1)[1]
    return None


def load_state():
    if os.path.exists(STATE_FILE):
        with open(STATE_FILE) as f:
            return json.load(f)
    return {"seen_ids": [], "last_check": None}


def save_state(state):
    with open(STATE_FILE, "w") as f:
        json.dump(state, f, indent=2)


def fetch_receiving_list(api_key):
    """List received emails from Resend (all pages)."""
    all_emails = []
    after = None
    while True:
        url = "https://api.resend.com/emails/receiving"
        if after:
            url += f"?after={after}"
        req = urllib.request.Request(
            url,
            headers={"Authorization": f"Bearer {api_key}", "User-Agent": "Mozilla/5.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                data = json.loads(r.read().decode())
        except Exception as exc:
            print("Erreur list receiving:", type(exc).__name__, str(exc)[:200], file=sys.stderr)
            break
        emails = data.get("data", [])
        all_emails.extend(emails)
        if not data.get("has_more") or not emails:
            break
        after = emails[-1].get("id")
    return {"data": all_emails, "has_more": False}


def fetch_email_detail(api_key, email_id):
    """Fetch full email content from Resend."""
    req = urllib.request.Request(
        f"https://api.resend.com/emails/receiving/{email_id}",
        headers={"Authorization": f"Bearer {api_key}", "User-Agent": "Mozilla/5.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode())
    except Exception as exc:
        print("Erreur fetch detail:", type(exc).__name__, str(exc)[:200], file=sys.stderr)
        return None


def classify(body, subject):
    text = (subject + " " + body).lower()
    if re.search(r"no thanks|non merci|not interested|no need|unsubscribe|stop", text):
        return "opt-out"
    if re.search(r"interested|yes|sure|let'?s|call me|phone|meeting|preview|send|more info|tell me more", text):
        return "positive"
    if re.search(r"not now|maybe later|busy|another time", text):
        return "neutral"
    return "unknown"


def notify_ntfy(title, message, tags="email,reply"):
    topic = ntfy_topic()
    if not topic:
        print("NTFY_TOPIC non configure", file=sys.stderr)
        return False
    safe_title = title.encode("ascii", "ignore").decode("ascii") or "WEBSITES OFFERS"
    max_body = 3800
    if len(message) > max_body:
        message = message[:max_body] + "\n\n[... message tronque pour NTFY. Voir Resend pour le contenu complet.]"
    try:
        req = urllib.request.Request(f"{NTFY_URL}/{topic}",
                                     data=message.encode("utf-8"),
                                     headers={"Title": safe_title, "Priority": "high", "Tags": tags},
                                     method="POST")
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status == 200
    except Exception as exc:
        print("Erreur ntfy:", type(exc).__name__, str(exc)[:200], file=sys.stderr)
        return False


def check_once(baseline=False):
    api_key = get_resend_key()
    if not api_key:
        print("RESEND_API_KEY introuvable. Mettre la cle dans RESEND_API_KEY ou /tmp/opencode/resend_key.txt", file=sys.stderr)
        sys.exit(1)

    state = load_state()
    seen = set(state.get("seen_ids", []))

    data = fetch_receiving_list(api_key)
    if not data or "data" not in data:
        print("Impossible de recuperer les emails recus.", file=sys.stderr)
        return []

    emails = data.get("data", [])
    new_emails = []
    for e in emails:
        eid = e.get("id")
        if eid in seen:
            continue
        new_emails.append(e)

    state["seen_ids"] = sorted(set([e["id"] for e in emails]) if baseline else seen | set(e["id"] for e in emails))
    state["last_check"] = datetime.now().isoformat(timespec="seconds")
    save_state(state)

    print(f"[{state['last_check']}] {len(emails)} email(s) recu(s), {len(new_emails)} nouveau(x)")

    for e in new_emails:
        eid = e.get("id")
        detail = fetch_email_detail(api_key, eid)
        if not detail:
            print(f"  [erreur] Impossible de lire {eid}")
            continue
        frm = detail.get("from", "")
        subj = detail.get("subject", "")
        date = detail.get("created_at", "")
        body = detail.get("text") or ""
        if not body:
            html = detail.get("html") or ""
            body = re.sub(r"<[^>]+>", " ", html)
            body = re.sub(r"\s+", " ", body).strip()

        cat = classify(body, subj)
        sender_short = frm.split("<")[-1].replace(">", "").strip() or frm[:40]
        title = f"WEBSITES OFFERS — reply from {sender_short}"
        message = (
            f"WEBSITES OFFERS — New reply received\n"
            f"{'='*40}\n\n"
            f"De: {frm}\n"
            f"Date: {date}\n"
            f"Sujet: {subj}\n"
            f"Categorie: {cat.upper()}\n"
            f"\n--- Contenu ---\n\n{body}\n\n"
            f"---\n"
            f"Reponds a {frm}"
        )
        if not baseline:
            ok = notify_ntfy(title, message, tags="email,briefcase,computer")
            print(f"  [{'NTFY OK' if ok else 'NTFY FAIL'}] {frm} | {subj[:60]} | cat={cat}")
            print(f"    Body ({len(body)} chars): {body[:150]}...")
        else:
            print(f"  [baseline] {frm} | {subj[:60]} | cat={cat}")

    return new_emails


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