# Cornerman: what's new in Lovable and how to use it

## 1. Discovery findings
- App is on the older "classic" setup (Vite + React Router). Lovable now offers a move to the modern TanStack Start setup, which gives proper server-rendered pages (better for search and link previews).
- Emails (reminders, weekly digest) go through Resend with your own key. Lovable Email now handles app emails from your own domain, with scheduled sends and attachments, without a third-party key.
- AI features already use Lovable's AI service; newer models are available, and per-request AI logs can now be inspected.
- Payments run on Paddle (works; keep).
- New built-in tools not yet used: SEO/AEO review, cookie-free visitor analytics with real-visitor performance, pre-publish security checks, cookie consent banner, installable app (PWA), framed screenshots for listings.
- Public /roast page has no search-friendly metadata of its own and is the main growth page.

## 2-4. Improvements (MoSCoW, effort, order)
Credits are usage-based, so effort is given as Small / Medium / Large instead of exact numbers. Rough guide: Small = a few messages, Medium = a handful, Large = many messages over several sessions.

| # | Improvement | MoSCoW | Effort |
|---|---|---|---|
| 1 | Run the new security review and fix findings before sale | Must | Small–Medium |
| 2 | SEO/AEO review: titles, descriptions, share previews for /, /roast, /pricing; sitemap | Must | Small |
| 3 | Move reminder + weekly digest emails to Lovable Email (own domain, drop Resend key) | Should | Medium |
| 4 | Turn on visitor analytics review: track roast-to-signup funnel to prove traction for buyers | Should | Small |
| 5 | Upgrade AI models used by the coach and roast; check AI logs for failures | Should | Small |
| 6 | Cookie consent banner (UK/EU visitors) | Should | Small |
| 7 | Installable app on phones (home screen icon, offline shell) | Could | Medium |
| 8 | Framed product screenshots for the Acquire.com listing | Could | Small |
| 9 | Migrate to TanStack Start for server-rendered pages | Could | Large |
| 10 | Native phone app | Won't (now) | — |

## Recommended order
1 → 2 → 4 → 5 → 3 → 6 → 8 → 7 → 9

Why: security and search first (they protect sale value), then measurement and AI quality, then email consolidation, then polish.

## Technical details
- Security: security scan + Cloud linter (existing SECURITY DEFINER warnings).
- Email: replace Resend calls in send-reminders and weekly-digest with Lovable Email transactional sends; needs a verified sender domain.
- Migration (#9) touches routing everywhere; do last and only if the buyer values SEO.
