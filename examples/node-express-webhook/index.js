const crypto = require("crypto");
const express = require("express");

const app = express();
const port = process.env.PORT || 4000;
const webhookSecret = process.env.WEBHOOK_SECRET || "replace_me";

app.post("/webhook", express.raw({ type: "*/*" }), (req, res) => {
  const timestamp = req.header("x-apian-timestamp");
  const signature = req.header("x-apian-signature");
  const rawBody = req.body.toString("utf8");

  if (!timestamp || !signature) {
    return res.status(400).json({ error: "Missing signature headers" });
  }

  const payload = `${timestamp}.${rawBody}`;
  const expected = `sig=${crypto.createHmac("sha256", webhookSecret).update(payload).digest("hex")}`;

  if (!safeCompare(signature, expected)) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch (error) {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  console.log("Webhook event:", event.type, event.messageId);
  return res.json({ received: true });
});

app.listen(port, () => {
  console.log(`Webhook listener running on http://localhost:${port}/webhook`);
});

function safeCompare(a, b) {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}
