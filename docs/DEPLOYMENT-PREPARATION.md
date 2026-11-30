# Deployment Preparation — Cedars Special Needs Consult Website

This is a preparation guide only. The site has not been deployed. No hosting provider, production domain, DNS records, or production environment has been selected or changed.

## Before deployment

Cedars should confirm or approve each item below:

- The official site name, logo, About content, and all public service descriptions.
- The street address and exact map point before either is published.
- The privacy notice, consent wording, and the organisation's email retention and handling practices.
- At least one real form submission and email delivery to `Cedars.sen@gmail.com` after the email provider is configured.
- The Resend sender address and account/domain verification.
- The production domain, its preferred canonical form (with or without `www`), and hosting provider.
- Approved article text, author details, and sources before adding resources.
- Any permissions needed for photographs, testimonials, or child-related content.

The privacy page is marked as a draft and excluded from search indexing. Do not remove that protection until its content is reviewed and approved.

## Run a release check

Use Node.js 20.9 or newer and pnpm. From the repository folder, run:

```powershell
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm build
```

The current project has no automated test script. Before a release, also review the desktop, tablet, and mobile experience; navigation; contact forms; WhatsApp links; keyboard access; and browser console. Phase 7 visual browser checks have not been completed yet.

## Hosting setup

Choose and approve a hosting provider before connecting the production branch. For a Next.js host, use the repository's pnpm lockfile and standard Next.js build command `pnpm build`. Preview the release first and confirm every outstanding item above.

Set these values in the host's private environment-variable settings. Do not commit secrets or paste them into client-side code.

| Variable | Purpose | Required before |
| --- | --- | --- |
| `RESEND_API_KEY` | Private key for sending website enquiries through Resend | Email delivery test |
| `CONTACT_FROM_EMAIL` | Sender address verified with Resend | Email delivery test |
| `CONTACT_TO_EMAIL` | Cedars inbox receiving enquiries; currently `Cedars.sen@gmail.com` | Production email test |
| `SITE_URL` | Confirmed HTTPS website origin, without a placeholder value | Canonical links, absolute sitemap URLs, and production social previews |

The project includes placeholders in `.env.example`. That file is an example only; the actual values belong in local ignored environment files or the hosting provider's secret settings.

## Domain and DNS

After Cedars chooses a domain and provider, use that provider's current instructions to connect the domain. Confirm the preferred `www` or non-`www` address, HTTPS certificate, and redirect before setting `SITE_URL`. Then inspect `/robots.txt`, `/sitemap.xml`, canonical page tags, and the Open Graph image using the real domain. No DNS changes are included in this preparation phase.

## Final pre-launch checklist

- [ ] User has reviewed the site and explicitly approved deployment.
- [ ] Privacy notice and consent language have been reviewed and approved.
- [ ] Real email delivery works and replies return to the enquirer's email.
- [ ] Resend sender verification and private production settings are complete.
- [ ] `SITE_URL` matches the confirmed HTTPS domain.
- [ ] WhatsApp opens the confirmed Cedars number.
- [ ] Contact details and any published address are verified.
- [ ] All routes, page titles, social previews, sitemap, and robots output are reviewed.
- [ ] Responsive, keyboard, form validation, and error-state checks are completed.
- [ ] Resource articles are approved and sourced, or the empty resource notice remains.
- [ ] No secret, sensitive child record, unsupported claim, or unapproved image is published.
- [ ] A rollback path is understood for the chosen hosting provider.

## After launch

Confirm the production pages load over HTTPS, submit a controlled enquiry and verify delivery, open the WhatsApp link, inspect a shared-page preview, and confirm the live sitemap and robots output. Watch the inbox and hosting logs for delivery errors, but avoid collecting or retaining sensitive child records in general enquiry workflows.

