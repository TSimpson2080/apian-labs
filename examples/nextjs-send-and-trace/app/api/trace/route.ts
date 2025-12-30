import { NextResponse } from "next/server";

const baseUrl = process.env.API_BASE_URL ?? "https://api.apianlabs.com";

export async function GET(request: Request) {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: "Missing API_KEY" }, { status: 500 });
  }

  const { searchParams } = new URL(request.url);
  const messageId = searchParams.get("messageId");

  if (!messageId) {
    return NextResponse.json({ error: "Missing messageId" }, { status: 400 });
  }

  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/messages/${messageId}/trace`, {
    headers: {
      "x-api-key": apiKey,
    },
  });

  const data = await response.json().catch(() => ({}));
  return NextResponse.json(data, { status: response.status });
}
