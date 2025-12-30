# Traces and proof artifacts

## What you'll learn

This guide explains the trace timeline and the proof artifacts Relay generates for every message. You will learn which fields show retries, failovers, receipts, and recommended actions.

## Trace timeline fields

Each trace event includes:

- `ts`: Timestamp of the event
- `type`: Event type (attempt started, attempt failed, failover triggered, receipt received)
- `provider`: Provider involved, when applicable
- `attemptIndex`: Attempt number
- `error`: Normalized error details, when applicable

## Export bundle

Relay supports exporting the trace timeline as JSON for support cases and post-incident review.

## Example trace event

```json
{
  "ts": "2025-01-01T12:00:05Z",
  "type": "failover.triggered",
  "provider": "twilio",
  "attemptIndex": 1,
  "error": {
    "category": "timeout",
    "message": "Provider timeout",
    "recommendedAction": "retry_later"
  }
}
```

## Next steps

- Review the [Error taxonomy](error-taxonomy.md).
- Integrate [Webhooks](webhooks.md).
- Return to the [Quickstart](quickstart.md).
