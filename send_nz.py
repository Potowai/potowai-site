#!/usr/bin/env python3
"""Envoi des emails de prospection NZ via Resend.

Usage:
    export RESEND_API_KEY="re_..."
    export RESEND_FROM="Alexis <bonjour@potowai.tech>"
    python3 send_nz.py --dry-run       # vérifie sans envoyer
    python3 send_nz.py --limit 5       # envoie 5 emails
    python3 send_nz.py                 # envoie tout
"""
import json
import os
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LEADS = json.loads(Path('/tmp/opencode/all_nz_leads.json').read_text())
SENT_LOG = ROOT / 'send_log.jsonl'
LINKS = {
    'cafe': 'https://potowai.tech/cafes-restaurants/',
    'motel': 'https://potowai.tech/motels-holiday-parks/',
    'trade': 'https://potowai.tech/trades-services/',
}
VERT_EN = {'cafe': 'cafés and restaurants', 'motel': 'motels and holiday parks', 'trade': 'trades and local services'}


def already_sent():
    out = set()
    if SENT_LOG.exists():
        for line in SENT_LOG.read_text().splitlines():
            if not line.strip():
                continue
            try:
                r = json.loads(line)
                if r.get('status') == 200 and r.get('email'):
                    out.add(r['email'].lower())
            except Exception:
                pass
    return out


def body(l):
    return (
        f"Hi {l['name']} team,\n\n"
        f"I had a look at {l['url']}. Two things stood out: {l['p1']}. And {l['p2']}.\n\n"
        "I build one-page websites for local businesses in New Zealand: opening hours, "
        "location, prices and a tap-to-call button in the first screen, with a clear "
        "structure so Google and AI assistants can read the page. You see the finished "
        "site before you pay anything — if it isn't right, you pay nothing. Fixed price: "
        "NZ$1,725 incl. GST.\n\n"
        f"Here is the page where I explain the approach for {VERT_EN[l['cat']]}: {LINKS[l['cat']]}\n\n"
        "If you want, send me your business link on WhatsApp (+64 27 345 3686) and I'll "
        "build a free preview of your page.\n\n"
        "If you'd rather not hear from me, just reply \"no thanks\" and I won't contact you again.\n\n"
        "Alexis Fiolleau\nIndependent developer — Nantes / New Zealand\nhttps://potowai.tech/"
    )


def subject(l):
    return f"A quick idea for {l['name']}'s website"


def send(api_key, from_addr, to, subj, text):
    import urllib.request, json as j
    payload = j.dumps({
        'from': from_addr,
        'to': [to],
        'subject': subj,
        'text': text,
    }).encode()
    req = urllib.request.Request('https://api.resend.com/emails', data=payload,
                                 headers={'Authorization': f'Bearer {api_key}',
                                          'Content-Type': 'application/json',
                                          'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, j.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]


def main():
    key = os.environ.get('RESEND_API_KEY', '')
    frm = os.environ.get('RESEND_FROM', '')
    dry = '--dry-run' in sys.argv
    limit = None
    if '--limit' in sys.argv:
        limit = int(sys.argv[sys.argv.index('--limit') + 1])

    sent = already_sent()
    targets = [l for l in LEADS if l['email'] and l['email'].lower() not in sent]
    if limit:
        targets = targets[:limit]

    if not dry:
        if not key.startswith('re_'):
            sys.exit('RESEND_API_KEY manquante ou invalide (doit commencer par re_).')
        if not frm:
            sys.exit('RESEND_FROM manquant.')

    print(f'{len(targets)} destinataires · mode {"DRY-RUN" if dry else "ENVOI"} (déjà envoyés: {len(sent)})')
    ok = fail = 0
    for i, l in enumerate(targets, 1):
        if dry:
            print(f'  [{i}] {l["name"]} <{l["email"]}> — {subject(l)}')
            continue
        status, resp = send(key, frm, l['email'], subject(l), body(l))
        rec = {'name': l['name'], 'email': l['email'], 'status': status, 'response': resp}
        with SENT_LOG.open('a') as f:
            f.write(json.dumps(rec) + '\n')
        if status == 200:
            ok += 1
            print(f'  [{i}] OK {l["name"]}')
        else:
            fail += 1
            print(f'  [{i}] ÉCHEC {l["name"]} {status} {str(resp)[:120]}')
        time.sleep(1.2)
    print(f'Envoyés: {ok} · Échecs: {fail}')


if __name__ == '__main__':
    main()