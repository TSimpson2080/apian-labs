# Webhook verification (curl)

## What you will learn

This snippet shows the signature inputs you need to verify Relay webhooks. Use the same header names when you implement verification in your service.

## Signature inputs

- `x-apian-timestamp`
- `x-apian-signature`

## Payload format

Compute the HMAC SHA-256 over:

```
{timestamp}.{raw_body}
```

Compare the result to the signature header using a constant time comparison.

## Next steps

- Review `docs/relay/webhooks.md`.
- Test the Express webhook example in `examples/node-express-webhook/`.
