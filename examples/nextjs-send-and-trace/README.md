# Next.js send + trace example

## What you will learn

This example shows how to send a test message through Relay and fetch its trace timeline from a simple Next.js UI. It keeps the API key on the server by proxying requests through API routes.

## Setup

1) Copy the env file and add your API key:

```bash
cp .env.local.example .env.local
```

2) Install dependencies:

```bash
npm install
```

3) Start the dev server:

```bash
npm run dev
```

Open `http://localhost:3000` and use a test-mode allowlisted destination number.

## Notes

- The UI sends requests to `/api/send` and `/api/trace`.
- Configure `API_BASE_URL` if you are targeting a custom environment.

## Next steps

- Review the Relay docs in `docs/relay/`.
- Try the webhook example in `examples/node-express-webhook/`.
