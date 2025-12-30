# Routing policies

## What you'll learn

This guide explains how Relay uses deterministic routing policies to control failover. You will understand provider ordering, retry behavior, and cooldown windows.

## Deterministic provider order

You choose the provider order. Relay always attempts providers in that order when retryable failures occur.

## Retry rules

Retryable failures include timeouts, 5xx responses, and rate limiting. Your policy controls how many retries happen before failover.

## Cooldown windows

After failover, the primary provider can be placed into a cooldown window. Relay uses this cooldown to avoid repeated failures during provider incidents.

## Policy management (planned)

Policy CRUD endpoints are planned. For now, configure routing policies in the Apian Labs portal.

## Example policy structure

```json
{
  "segment": "transactional",
  "providerOrder": ["twilio", "telnyx"],
  "rules": {
    "maxRetries": 1,
    "cooldownSeconds": 300
  }
}
```

## Next steps

- Review [Traces and proof](traces-and-proof.md).
- Configure [Webhooks](webhooks.md).
- Check the [Error taxonomy](error-taxonomy.md).
