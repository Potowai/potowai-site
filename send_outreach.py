#!/usr/bin/env python3
"""Envoi des emails de prospection via Resend.

Usage:
    export RESEND_API_KEY="re_..."          # clé Resend (commence par re_)
    export RESEND_FROM="Alexis <bonjour@potowai.tech>"   # expéditeur sur domaine vérifié
    python3 send_outreach.py --dry-run       # vérifie sans envoyer
    python3 send_outreach.py --limit 5       # envoie 5 emails
    python3 send_outreach.py                 # envoie tout (39)

La clé n'est JAMAIS écrite sur disque ni dans le dépôt.
"""
import json
import os
import sys
import time
import urllib.request
import urllib.error
from pathlib import Path

ROOT = Path(__file__).resolve().parent
LEADS = json.loads(Path('/tmp/opencode/leads.json').read_text())
LINKS = {'cafe': 'https://potowai.tech/cafes-restaurants/',
         'motel': 'https://potowai.tech/motels-holiday-parks/',
         'trade': 'https://potowai.tech/trades-services/'}
VERT_EN = {'cafe': 'cafés and restaurants', 'motel': 'motels and holiday parks', 'trade': 'trades and local services'}
VERT_FR = {'cafe': 'cafés et restaurants', 'motel': 'motels et holiday parks', 'trade': 'artisans et services de proximité'}
LOG = ROOT / 'send_log.jsonl'


def body(l):
    if l['lang'] == 'en':
        return (f"Hi {l['name']} team,\n\n"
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
                "Alexis Fiolleau\nIndependent developer — Nantes / New Zealand\nhttps://potowai.tech/")
    return (f"Bonjour,\n\n"
            f"J'ai regardé votre site {l['url']}. Deux choses m'ont frappé : {l['p1']}. Et {l['p2']}.\n\n"
            "Je crée des sites vitrine d'une page pour les commerces locaux : horaires, tarifs, "
            "plan et bouton d'appel dès le premier écran, avec une structure claire pour Google "
            "et les assistants IA. Vous voyez la page terminée avant de payer ; si elle ne vous "
            "convient pas, vous ne payez rien. Le prix fixe est confirmé par écrit avant tout travail.\n\n"
            f"Voici la page où j'explique l'approche pour {VERT_FR[l['cat']]} : {LINKS[l['cat']]}\n\n"
            "Si vous le souhaitez, envoyez-moi le lien de votre activité sur WhatsApp "
            "(+64 27 345 3686) et je vous prépare un aperçu gratuit.\n\n"
            "Si vous préférez ne plus recevoir de messages de ma part, répondez simplement "
            "« non merci » et je ne vous recontacterai pas.\n\n"
            "Bien cordialement,\nAlexis Fiolleau\nDéveloppeur indépendant — Nantes / Nouvelle-Zélande\nhttps://potowai.tech/")


def subject(l):
    return (f"A quick idea for {l['name']}'s website" if l['lang'] == 'en'
            else f"Une idée pour le site de {l['name']}")


def send(api_key, from_addr, to, subj, text):
    payload = json.dumps({
        'from': from_addr,
        'to': [to],
        'subject': subj,
        'text': text,
    }).encode()
    req = urllib.request.Request('https://api.resend.com/emails', data=payload,
                                 headers={'Authorization': f'Bearer {api_key}',
                                          'Content-Type': 'application/json',
                                          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:300]


def main():
    key = os.environ.get('RESEND_API_KEY', '')
    frm = os.environ.get('RESEND_FROM', '')
    dry = '--dry-run' in sys.argv
    limit = None
    if '--limit' in sys.argv:
        limit = int(sys.argv[sys.argv.index('--limit') + 1])

    targets = [l for l in LEADS if l['email']]
    if limit:
        targets = targets[:limit]

    if not dry:
        if not key.startswith('re_'):
            sys.exit('RESEND_API_KEY manquante ou invalide (doit commencer par re_).')
        if not frm:
            sys.exit('RESEND_FROM manquant (ex: "Alexis <bonjour@potowai.tech>").')

    print(f'{len(targets)} destinataires · mode {"DRY-RUN" if dry else "ENVOI"}')
    ok = fail = 0
    for i, l in enumerate(targets, 1):
        if dry:
            print(f'  [{i}] {l["name"]} <{l["email"]}> — {subject(l)}')
            continue
        status, resp = send(key, frm, l['email'], subject(l), body(l))
        rec = {'name': l['name'], 'email': l['email'], 'status': status, 'response': resp}
        with LOG.open('a') as f:
            f.write(json.dumps(rec) + '\n')
        if status == 200:
            ok += 1
            print(f'  [{i}] OK {l["name"]}')
        else:
            fail += 1
            print(f'  [{i}] ÉCHEC {l["name"]} {status} {str(resp)[:120]}')
        time.sleep(1.2)  # courtoisie + limite Resend
    print(f'Envoyés: {ok} · Échecs: {fail}')


if __name__ == '__main__':
    main()