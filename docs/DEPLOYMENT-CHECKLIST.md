# Deployment checklist

This guide is for the public Cedars website. Do not deploy or change DNS until Cedars approves the launch.

## Vercel project

- Import the GitHub repository `cedarssen-hash/Cedars-SEN-Consult-Website` into the Cedars Vercel account.
- Use the repository root as the project root and the Next.js framework preset.
- Use Node.js 20.9 or later. The build command is `npm run build`; the project uses npm.
- Pull requests should create Preview deployments. The production branch is `main`.
- Review the deployment logs and status before sharing a preview.
- Confirm the final public domain with Cedars before changing domain assignments or DNS.
- Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS origin in the relevant Vercel environment. The source has a Vercel production-domain fallback, but a confirmed custom domain should be configured explicitly.

## Environment variables

Configure these in Vercel under **Settings → Environment Variables**. Never commit real values.

| Variable | Preview | Production | Notes |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Required for Preview email delivery | Required for live email delivery | Secret Resend API key; keep server-side. The current Preview key is available to all Preview branches. |
| `RESEND_FROM_EMAIL` | Add after Cedars has a verified sending domain | Required for live email delivery | Use a sender address on a domain verified in Resend. |
| `NEXT_PUBLIC_SITE_URL` | Optional | Set to the confirmed canonical HTTPS origin | Used for canonical metadata, sitemap, and robots host. |

Use `.env.example` only as a placeholder reference. Add real secrets in Vercel, not in GitHub, chat, or browser code. Redeploy after changing environment variables.

## Deferred email delivery check

Email delivery is unverified because Cedars' sender domain is not ready. This check is deferred until production launch preparation; the site must not be treated as ready to launch until it passes.

1. Verify the sender domain in Resend.
2. Add `RESEND_FROM_EMAIL` for all Preview branches in Vercel, using the verified sender address.
3. Redeploy the `codex/phase-7-qa-deployment` branch to Preview.
4. Submit synthetic, non-sensitive test enquiries through both the general and institutional forms. Confirm receipt at Cedars.sen@gmail.com and verify reply-to. Do not include child medical or developmental information.
5. After Preview delivery passes, configure the required Resend variables in Production and get explicit approval before the production deployment.

## Checks before launch

- [ ] Cedars reviews and approves the draft Privacy Policy, including privacy contact, enquiry retention, access, and applicable requirements.
- [ ] Cedars approves the published site content and confirms contact information.
- [ ] Preview email delivery passes for both general and institutional forms after the sender domain is verified.
- [ ] Confirm the production environment has the Resend sender and API key configured.
- [ ] Verify the production build, lint, and TypeScript checks in GitHub Actions for the final commit.
- [ ] Inspect Preview on desktop, tablet, and mobile. Check keyboard focus, navigation, form labels/errors, image alt text, contrast, and console errors.
- [ ] Check internal links, WhatsApp number, phone/email links, sitemap.xml, robots.txt, canonical URLs, and the Open Graph image.
- [ ] Confirm no secrets are committed and `.env.example` contains placeholders only.
- [ ] Obtain explicit approval before production deployment or DNS changes.

## Routine release flow

1. Open a pull request and review its Preview deployment.
2. Wait for GitHub Actions and the Vercel Preview checks to pass.
3. Merge only after the user approves the completed phase.
4. Review the resulting production deployment status and test the live site.
5. Keep a record of the deployed commit and any follow-up fixes.
