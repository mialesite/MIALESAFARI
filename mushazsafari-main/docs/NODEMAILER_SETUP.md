# NodeMailer SMTP Configuration Guide

How the Miale Safari notification mail is configured. Mail is sent from the
Next.js API routes in `src/services/email/service.ts`.

## 1. Required Environment Variables

Credentials come from the environment only. Nothing in Firestore stores or
supplies an SMTP password, so a compromise of the database cannot leak mail
credentials, and rotating a password is a Vercel env change plus a redeploy.

```env
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_USER=info@mialesafari.com
SMTP_PASS=your-mailbox-password
EMAIL_FROM_NAME=Miale
EMAIL_FROM_ADDRESS=info@mialesafari.com
ADMIN_NOTIFY_EMAIL=info@mialesafari.com
```

`SMTP_PASS` is the only one without a default: the service throws if it is
missing, so a misconfigured deploy fails loudly instead of silently dropping
enquiries. The rest fall back to the values above.

## 2. Firestore Dynamic Configuration

The `system/config` document is limited to presentation settings.

*   **Collection**: `system`
*   **Document ID**: `config`
*   **Fields used by mail**:
    *   `companySignature` (string): HTML signature appended to notification footers.

Staff writes to `system/config` (see `firestore.rules`); a visitor submitting a
public form cannot read it, so the service falls back to `MIALE • ARUSHA`.

## 3. Transport Behaviour

*   **Port 465** connects with `secure: true`; **587** uses STARTTLS with
    `requireTLS`.
*   TLS certificates are verified (`rejectUnauthorized: true`, minimum TLS 1.2).
    A mail server presenting an untrusted chain fails the send rather than
    receiving the password in transit.
*   A send that fails on an unreachable socket is retried over 587 STARTTLS,
    because cloud egress commonly blocks 465.
*   Visitor-facing forms use the non-throwing `trySend*` methods: a transport
    fault is logged and reported to the caller as "not emailed" so the visitor
    is never told to resubmit a booking that was already stored.

## 4. Security Notes

*   **App Passwords**: If using Gmail or Outlook, generate an "App Password"
    rather than using the account password.
*   **Header injection**: Subject lines include text typed into public forms, so
    they are stripped of CR/LF and length-capped before use.
*   **HTML**: Every interpolated value is escaped in `src/services/email/templates.ts`.
    Only `companySignature`, which staff author, is inserted as markup.
*   **Validation**: The diagnostic at `/admin/settings` runs `verifyConnection()`.
    It calls `/api/admin/test-email`, which requires a verified staff ID token,
    so it cannot be used by a stranger as a mail relay or a probe of the
    transport.
