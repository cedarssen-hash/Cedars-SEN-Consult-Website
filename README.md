# Cedars Special Needs Consult Website

Official public website project for Cedars Special Needs Consult, a child-development and special-needs support organisation based in Ilorin, Kwara State, Nigeria.

## Repository purpose

This repository is dedicated to the public website. It is separate from the professional Neurodevelopmental Practice and Care Management Platform.

## Current status

**Phase 7 — quality review and deployment preparation.** Code checks are being run and deployment guidance is in [docs/DEPLOYMENT-PREPARATION.md](./docs/DEPLOYMENT-PREPARATION.md). Browser-based visual and interaction checks are blocked because the local preview is unreachable from the available browser tools.

## Project documents

Read [AGENTS.md](./AGENTS.md), then review the requirements in `docs/`:

- [Project brief](./docs/PROJECT-BRIEF.md)
- [Sitemap](./docs/SITEMAP.md)
- [Design system](./docs/DESIGN-SYSTEM.md)
- [Content plan](./docs/CONTENT-PLAN.md)
- [Technical requirements](./docs/TECHNICAL-REQUIREMENTS.md)
- [Phase plan](./docs/PHASE-PLAN.md)
- [Acceptance criteria](./docs/ACCEPTANCE-CRITERIA.md)
- [Deployment preparation](./docs/DEPLOYMENT-PREPARATION.md)

## Run the foundation locally

1. Install Node.js 20.9 or newer and pnpm.
2. Open a terminal in this project folder.
3. Run `pnpm install` once to install the project packages.
4. Run `pnpm dev` to start the preview.
5. Open `http://localhost:3000` in your browser.

Useful checks are `pnpm lint`, `pnpm typecheck`, and `pnpm build`.

## Email form setup

The contact form sends enquiries through Resend from the server. Before real submissions can be delivered, configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a sender address verified with Resend), and `CONTACT_TO_EMAIL` in the hosting environment. Keep the API key private and never add it to browser code or commit it. Without these settings, visitors are directed to email or WhatsApp instead.

For production SEO URLs, set `SITE_URL` to Cedars' confirmed HTTPS website address. This enables absolute canonical links and the production sitemap/robots sitemap reference. Leave it unset until the domain is confirmed.

## Contact information supplied

- Email: Cedars.sen@gmail.com
- Phone: +234 813 561 8486
- WhatsApp: https://wa.me/2348135618486
- Address supplied: Suite 3, Legislative Arcade, Irewoladed, New Yidi Road, Ilorin, Kwara State, Nigeria. Verify spelling and exact location before publication or map embedding.

Do not publish placeholders as facts. Do not invent credentials, partnerships, testimonials, statistics, clinical tools, or programme dates. Never collect sensitive child medical or developmental records through general enquiry forms.

