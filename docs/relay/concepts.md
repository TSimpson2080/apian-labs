# Relay concepts

## What you'll learn

This guide defines the core concepts in Apian Labs Relay so you can interpret traces and configure routing policies. It explains how Relay sits on top of your providers and what proof artifacts you get for each message.

## Relay and providers

Relay is not an SMS provider. You connect your existing providers (for example Twilio and Telnyx) and Relay orchestrates routing across them based on your policy.

## Attempts and receipts

- An **attempt** is a single send operation to one provider.
- A **receipt** is the downstream provider delivery confirmation.

## Trace timelines

Every message produces a trace timeline that records attempts, retries, failovers, receipts, and normalized errors in order.

## Routing policies

Policies define provider order, retry rules, and cooldown windows. Relay follows the policy deterministically so outcomes are explainable.

## Segments

Segments are labels that group traffic with the same routing policy (for example transactional vs incident).

## Next steps

- Configure [Routing policies](routing-policies.md).
- Review [Traces and proof](traces-and-proof.md).
- Integrate [Webhooks](webhooks.md).
