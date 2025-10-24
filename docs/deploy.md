# Deployment Guide — CodeX Digital Software Co

## Overview
- Frontend: Next.js on Vercel
- Backend: Express + Prisma on Render/Railway/AWS
- Database: PostgreSQL (Render, Railway, RDS, Neon, Supabase)
- Storage: AWS S3 (optional)
- Cache: Redis (optional)
- Email: Gmail SMTP (App Password)
- WhatsApp: Meta WhatsApp Cloud API

## 1) Backend Setup
1. Provision PostgreSQL and get `DATABASE_URL`.
2. Create environment variables:
```
NODE_ENV=production
PORT=4000
DATABASE_URL=postgresql://USER:PASS@HOST:5432/DB
JWT_SECRET=<long-random-string>
COOKIE_SECRET=<random>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=codexdigitalsoftwareco@gmail.com
SMTP_PASS=<gmail-app-password>
SMTP_FROM=codexdigitalsoftwareco@gmail.com
WHATSAPP_TOKEN=<meta-bearer-token>
WHATSAPP_PHONE_ID=<phone-number-id>
WHATSAPP_TO_DEFAULT=+9660508429788
S3_BUCKET=<optional>
S3_REGION=<optional>
S3_ACCESS_KEY_ID=<optional>
S3_SECRET_ACCESS_KEY=<optional>
REDIS_URL=<optional>
ADMIN_EMAIL=codexdigitalsoftwareco@gmail.com
```
3. Build and run:
```
npm -w @codex/api install
npm run -w @codex/api prisma:generate
npm run -w @codex/api prisma:migrate -- --name init
npm run -w @codex/api seed
npm run -w @codex/api build
npm run -w @codex/api start
```
4. Expose HTTPS (Render/Railway provide TLS). Add CORS origins to Vercel domain(s).

## 2) Frontend Setup (Vercel)
1. Set `NEXT_PUBLIC_API_URL` to your backend HTTPS URL.
2. Import `apps/web` into Vercel project root or use monorepo settings.
3. Build command: `npm run -w @codex/web build`
4. Output: `.next` (default). Set Node 20.

## 3) WhatsApp Cloud API
- Create a Meta app, enable WhatsApp, generate permanent token.
- Get `phone_number_id` and verify test numbers.
- Test with curl:
```
curl -X POST https://graph.facebook.com/v19.0/<PHONE_ID>/messages \
 -H "Authorization: Bearer <TOKEN>" -H "Content-Type: application/json" \
 -d '{"messaging_product":"whatsapp","to":"<E164>","type":"text","text":{"body":"Hello from CodeX Digital Software Co"}}'
```

## 4) Gmail SMTP
- Enable 2FA on Gmail and create an App Password.
- Use the app password in `SMTP_PASS`.

## 5) Admin Access
- First admin: `codexdigitalsoftwareco@gmail.com` (configured by `ADMIN_EMAIL`).
- Change seed password securely and rotate JWT secret.

## 6) Security Checklist
- Enforce HTTPS, HSTS via proxy
- Set strong `JWT_SECRET`, `COOKIE_SECRET`
- Configure CORS allowlist
- Configure rate limits (already enabled)
- Monitor logs and enable WAF (Cloudflare/AWS WAF)

## 7) Backups
- Use managed Postgres backups or run `pg_dump` nightly.

## 8) CI/CD
- GitHub Actions already builds PRs. Add deploy steps for your provider.

## 9) Testing
- Verify:
  - Auth signup/login + 2FA
  - Inquiry form sends email + WhatsApp, stores in DB
  - Admin endpoints protected; only admin JWT can access
  - RTL/Arabic pages render correctly
