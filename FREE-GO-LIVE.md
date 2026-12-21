# AQIQ — Go live for free (honest guide)

Prices/limits below were correct when written — **always check the provider's
current page** before relying on them. Nothing here needs a paid plan to start.

## What "free email" means in this website

- **Internal company mail (built in, free forever):** Dashboard → **Mail**.
  Every employee account gets an address like `ahmed@aqiq.local` (change the
  domain with the `COMPANY_DOMAIN` env var). Inbox, Sent, Starred, Archive,
  search, reply/forward, attachments, and "send to all employees" — all stored
  in this site's own database. New website inquiries arrive in admins' inboxes
  automatically.
- **Sending to outside addresses (free tier):** add SMTP env vars (below) from
  a free sender such as **Brevo** or **Resend** (free tiers exist; check daily
  limits). Then Compose can email clients too.
- **Receiving outside email into the dashboard:** that needs a real mailbox
  provider + IMAP, which free tiers generally don't give you. Free options:
  - **Zoho Mail Forever Free** — up to 5 users on your own domain, webmail/app
    only, **no IMAP**, so it lives outside this dashboard.
  - **Cloudflare Email Routing** — free forwarding from `you@yourdomain` to an
    existing inbox (forwarding only, not a mailbox).
  - When the team grows: Zoho Mail Lite (~$1/user/mo) or Google Workspace
    (~$7/user/mo) — check current pricing.

## Option 1 (recommended free): Oracle Cloud "Always Free" VPS

A real always-on server with a permanent disk — dashboard, uploads, mail and
inquiries survive restarts. Oracle asks for a card for identity verification
(check current terms; Always Free resources are not billed if you stay inside
them, but **you** must watch usage).

1. Create an Oracle Cloud account yourself (only you can do this + card check).
2. Create an Always Free compute instance (Ubuntu). Open ports 80/443 in its
   security list.
3. SSH in, install Node.js 22+, copy this site folder up (or `git clone`).
4. `cp .env.example .env`-style: set env vars (see below), `HOST=127.0.0.1`,
   `PORT=8765`, `SITE_URL=https://your-domain`.
5. Run it as a service: `systemd` unit or PM2 (`pm2 start server.js`), so it
   restarts on reboot.
6. Put **Caddy** in front for free automatic HTTPS:
   `your-domain { reverse_proxy 127.0.0.1:8765 }` in the Caddyfile.
7. Point your domain's DNS A record at the server IP (Cloudflare free DNS is
   fine). Wait for HTTPS, open `/admin.html`, create the owner account, then
   Dashboard → Employees to add your team.
8. **Back up `data/`** (database + uploads + mail attachments) regularly —
   e.g. a nightly copy to another free storage. Free hosting is not a backup.

## Option 2 (demo only): Render free tier

Fast to try, but free services **sleep** when idle (slow first visit) and the
disk is **ephemeral** — dashboard accounts, uploads, inquiries and mail can be
lost on restart/redeploy. Fine for showing someone the site; **not** for real
business data. (Check Render's current free limits.)

## Domain name

- A real domain (e.g. `aqiqfurniture.com`) usually costs ~$10–20/year — the
  one thing that is hard to get truly free and professional.
- Free subdomains exist from some hosts (e.g. `*.onrender.com`, free DNS
  providers), but they look temporary and email on them is limited. Use one to
  start, buy a domain when ready; then set `SITE_URL` and `COMPANY_DOMAIN`.

## Environment variables

| Variable | Purpose |
|---|---|
| `PORT`, `HOST` | Where the server listens (behind Caddy: `127.0.0.1`) |
| `SITE_URL` | Public origin, e.g. `https://www.example.com` (no trailing slash) |
| `COMPANY_DOMAIN` | Domain for employee addresses, e.g. `aqiqfurniture.com` (default `aqiq.local`) |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Optional owner login from hosting (else first-run setup in browser) |
| `SMTP_HOST`, `SMTP_PORT` | Free sender host/port (587 STARTTLS or 465 TLS) |
| `SMTP_USER`, `SMTP_PASS` | SMTP credentials from Brevo/Resend/Gmail app password |
| `SMTP_FROM` | Verified sender address, e.g. `hello@yourdomain` |
| `SMTP_STARTTLS=0` | Only for local/test SMTP servers without TLS |

Never commit real passwords/keys. Set them in the host's environment settings.

## First-day checklist

1. Open `/admin.html` → create owner username/password (or use env admin).
2. Dashboard → **Employees** → add each employee (name, username, role,
   temporary password). Share credentials privately; they must change the
   password after first sign-in.
3. Dashboard → **Mail** → send a welcome message to **All employees**.
4. Dashboard → Contact & Location → phone, WhatsApp, address, Maps link.
5. Replace sample photos/prices; review Privacy/Terms pages.
6. Test: submit a website inquiry → it should appear in Inquiries **and** as
   mail in the admin inbox.
