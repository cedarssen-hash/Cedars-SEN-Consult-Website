# Phase 5 — Secure email setup

The contact endpoint sends enquiries to **Cedars.sen@gmail.com** through Resend. The Resend key is read only by the server and must never be committed to GitHub or placed in browser code.

## Vercel environment variables

In the Vercel project, open **Settings → Environment Variables** and add:

- `RESEND_API_KEY`: a Resend API key allowed to send email.
- `RESEND_FROM_EMAIL`: a sender address on a domain verified in Resend.

Set both for **Preview** first. After email delivery is confirmed, configure **Production** and redeploy. Never paste the API key into a GitHub file or public chat.

## Delivery check

1. Open the Contact Us preview.
2. Submit a general enquiry with test contact details and a short, non-sensitive message.
3. Confirm that the message arrives at Cedars.sen@gmail.com and that replying to the email addresses the submitted reply-to address.
4. Submit the institutional form and confirm that the institution name is included.
5. Check the client-side required fields and server-side invalid/oversized request handling.
6. Do not use a child's medical or developmental details in a test enquiry.

The forms do not save enquiries in a database. They use HTML validation, server-side validation, a hidden honeypot and a per-instance request limit. The request limit is best-effort because serverless instances do not share memory.
