# Error taxonomy

## What you'll learn

This guide describes the normalized error categories Relay uses across providers. You will learn what each category means and the recommended action for operators.

## Categories

| Category | Meaning | Recommended action |
| --- | --- | --- |
| invalid_request | The request payload is invalid | Fix the request and retry |
| auth | API key or provider credentials are invalid | Rotate keys and retry |
| compliance | Sender or destination fails compliance checks | Complete compliance setup |
| insufficient_funds | Wallet or credits are insufficient | Add funds or credits |
| rate_limited | Provider rate limit exceeded | Reduce rate and retry |
| provider_down | Provider is unavailable | Fail over or retry later |
| provider_rejected | Provider rejected the message | Review provider error and sender setup |
| timeout | Provider timeout | Retry or fail over |
| unknown | Unexpected error | Check logs and contact support |

## Next steps

- Review [Traces and proof](traces-and-proof.md).
- Configure [Webhooks](webhooks.md).
- Return to the [Quickstart](quickstart.md).
