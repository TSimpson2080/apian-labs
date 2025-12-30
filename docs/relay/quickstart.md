# Relay quickstart

## What you'll learn

This quickstart walks you through sending a test message with Apian Labs Relay and fetching the trace timeline. You will also learn how to verify webhook signatures so you can trust delivery events in your systems.

## Requirements

- An API key from the Apian Labs portal
- A test-mode allowlisted destination number

## 1) Install the Node SDK

```bash
npm install @apian-labs/relay
```

## 2) Configure your API key

```bash
export API_KEY="your_api_key"
```

## 3) Send a test message

```js
import { Relay } from "@apian-labs/relay";

const relay = new Relay({
  apiKey: process.env.API_KEY,
  baseUrl: "https://api.apianlabs.com",
});

const response = await relay.sendMessage({
  to: "+15551234567",
  from: "+15559876543",
  body: "Relay test message",
  testMode: true,
});

console.log(response);
```

## 4) Fetch the trace timeline

```js
const trace = await relay.getTrace(response.messageId);
console.log(trace);
```

## 5) Verify webhook signatures

```js
import crypto from "crypto";

const timestamp = headers["x-apian-timestamp"];
const signature = headers["x-apian-signature"];
const payload = `${timestamp}.${rawBody}`;
const expected = `sig=${crypto.createHmac("sha256", webhookSecret).update(payload).digest("hex")}`;

const isValid = crypto.timingSafeEqual(
  Buffer.from(signature),
  Buffer.from(expected)
);
```

## Next steps

- Read the [Concepts](concepts.md) overview.
- Configure [Routing policies](routing-policies.md).
- Learn about [Traces and proof](traces-and-proof.md).
