import { NextResponse } from "next/server";

const baseUrl = process.env.API_BASE_URL ?? "https://api.apianlabs.com";

export async function POST(request: Request) {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Missing API_KEY" }, { status: 500 });
  }

  const body = await request.json();

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/messages`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json().catch(() => ({}));
  return NextResponse.json(data, { status: response.status });
}
