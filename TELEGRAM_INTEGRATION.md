# Telegram companion bot

The Telegram bot is an additional interface to the existing Showball's Edge
account. Firestore remains the source of truth and all payment verification and
Omada voucher provisioning must run in Firebase Functions.

## Initial commands

- `/start` and `/help` — show the main actions
- `/voucher` or `/buy` — open the secure web voucher checkout
- `/balance` — show data remaining for a linked Firebase account
- `/support` — open customer support

## Secure setup

```bash
firebase functions:secrets:set TELEGRAM_BOT_TOKEN
firebase functions:secrets:set TELEGRAM_WEBHOOK_SECRET
npm --prefix functions run build
firebase deploy --only functions:telegramWebhook
```

Set `APP_URL=https://your-production-domain.com` in `functions/.env` for the
selected Firebase project before deploying.

Register the deployed HTTPS function with Telegram using `setWebhook`. Include
the same random value as `secret_token`; Telegram will return it in the
`X-Telegram-Bot-Api-Secret-Token` header and the function rejects requests that
do not match.

Do not add the bot token, webhook secret, payment secret keys, or Omada
credentials to a `VITE_` environment variable. Vite variables are bundled into
the browser application.

## Account linking

The settings page should generate a short-lived, single-use link token in a
`telegram_link_tokens` collection. The bot consumes it and writes the Telegram
chat ID to the authenticated user's `telegram_chat_id` field. Do not link an
account using an email address typed into Telegram.

## Purchase completion

After a payment webhook is verified server-side:

1. Create or reserve the Omada voucher.
2. Write the transaction and voucher atomically in Firestore.
3. Read the user's linked `telegram_chat_id`.
4. Send the voucher code, plan and expiry through the bot.
5. Make notification delivery idempotent so webhook retries do not send
   duplicate vouchers.
