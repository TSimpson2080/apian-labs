"use client";

import { useState } from "react";

type ApiResponse = Record<string, unknown> | null;

export default function Page() {
  const [to, setTo] = useState("+15551234567");
  const [body, setBody] = useState("Relay test message");
  const [messageId, setMessageId] = useState("");
  const [sendResult, setSendResult] = useState<ApiResponse>(null);
  const [traceResult, setTraceResult] = useState<ApiResponse>(null);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    setLoading(true);
    setTraceResult(null);

    const response = await fetch("/api/send", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ to, body, testMode: true }),
    });

    const data = (await response.json()) as ApiResponse;
    setSendResult(data);

    if (data && typeof data.messageId === "string") {
      setMessageId(data.messageId);
    }

    setLoading(false);
  };

  const handleTrace = async () => {
    if (!messageId) return;
    setLoading(true);

    const response = await fetch(`/api/trace?messageId=${messageId}`);
    const data = (await response.json()) as ApiResponse;
    setTraceResult(data);

    setLoading(false);
  };

  return (
    <main className="grid">
      <section className="card grid">
        <div>
          <label htmlFor="to">Destination number (allowlisted)</label>
          <input id="to" value={to} onChange={(event) => setTo(event.target.value)} />
        </div>
        <div>
          <label htmlFor="body">Message</label>
          <textarea id="body" rows={4} value={body} onChange={(event) => setBody(event.target.value)} />
        </div>
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}>
          <button onClick={handleSend} disabled={loading}>Send</button>
          <button className="secondary" onClick={handleTrace} disabled={loading || !messageId}>
            Fetch trace
          </button>
        </div>
      </section>

      <section className="card">
        <h2>Send response</h2>
        <pre>{sendResult ? JSON.stringify(sendResult, null, 2) : "Send a message to see the response."}</pre>
      </section>

      <section className="card">
        <h2>Trace timeline</h2>
        <pre>{traceResult ? JSON.stringify(traceResult, null, 2) : "Fetch the trace to see events."}</pre>
      </section>
    </main>
  );
}
