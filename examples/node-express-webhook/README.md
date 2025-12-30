# Node Express webhook example

## What you will learn

This example shows how to receive Relay webhook events and verify signatures in an Express server. It logs the event type and messageId after signature verification.

## Setup

1) Install dependencies:

```bash
npm install
```

2) Export a webhook secret (or use the one from the portal):

```bash
export WEBHOOK_SECRET="your_webhook_secret"
```

3) Start the server:

```bash
npm start
```

The server listens on `http://localhost:4000/webhook`.

## Configure the webhook in the portal

Set the webhook URL to the local address above (or use a tunnel such as ngrok) and subscribe to events.

## Next steps

- Review webhook docs in `docs/relay/webhooks.md`.
- Try the Next.js example in `examples/nextjs-send-and-trace/`.
