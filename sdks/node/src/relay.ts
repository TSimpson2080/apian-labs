import axios, { AxiosInstance } from "axios";
import crypto from "crypto";
import {
  CreateWebhookRequest,
  ListWebhooksResponse,
  Message,
  MessageStatusResponse,
  SendMessageRequest,
  SendMessageResponse,
  TraceTimeline,
} from "./types";

export interface RelayClientOptions {
  apiKey: string;
  baseUrl?: string;
}

export class RelayClient {
  private client: AxiosInstance;

  constructor(options: RelayClientOptions) {
    const baseUrl = (options.baseUrl ?? "https://api.apianlabs.com").replace(/\/$/, "");

    this.client = axios.create({
      baseURL: baseUrl,
      headers: {
        "content-type": "application/json",
        "x-api-key": options.apiKey,
      },
    });
  }

  async sendMessage(payload: SendMessageRequest): Promise<SendMessageResponse> {
    const response = await this.client.post<SendMessageResponse>("/messages", payload);
    return response.data;
  }

  async getMessageStatus(messageId: string): Promise<MessageStatusResponse> {
    const response = await this.client.get<Message>(`/messages/${messageId}`);
    const data = response.data;
    return {
      messageId: data.messageId ?? data.id ?? messageId,
      status: data.status,
    };
  }

  async getTrace(messageId: string): Promise<TraceTimeline> {
    const response = await this.client.get<TraceTimeline>(`/messages/${messageId}/trace`);
    return response.data;
  }

  async listWebhooks(): Promise<ListWebhooksResponse> {
    const response = await this.client.get<ListWebhooksResponse>("/webhooks");
    return response.data;
  }

  async createWebhook(payload: CreateWebhookRequest) {
    const response = await this.client.post("/webhooks", payload);
    return response.data;
  }
}

export function verifyWebhookSignature(
  rawBody: string,
  headers: Record<string, string | string[] | undefined>,
  secret: string
): boolean {
  const signature = getHeader(headers, "x-apian-signature");
  const timestamp = getHeader(headers, "x-apian-timestamp");

  if (!signature || !timestamp) return false;

  const payload = `${timestamp}.${rawBody}`;
  const expected = `sig=${crypto.createHmac("sha256", secret).update(payload).digest("hex")}`;

  return safeCompare(signature, expected);
}

function getHeader(headers: Record<string, string | string[] | undefined>, name: string): string | undefined {
  const direct = headers[name] ?? headers[name.toLowerCase()] ?? headers[name.toUpperCase()];
  if (Array.isArray(direct)) return direct[0];
  return direct;
}

function safeCompare(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return crypto.timingSafeEqual(aBuf, bBuf);
}
