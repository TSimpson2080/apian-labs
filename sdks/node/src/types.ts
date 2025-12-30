export type MessageStatus =
  | "queued"
  | "sending"
  | "sent"
  | "delivered"
  | "failed"
  | "canceled";

export interface SendMessageRequest {
  to: string;
  body: string;
  from?: string;
  segment?: string;
  idempotencyKey?: string;
  metadata?: Record<string, unknown>;
  testMode?: boolean;
}

export interface SendMessageResponse {
  messageId: string;
  status: MessageStatus;
  traceUrl?: string;
  acceptedAt?: string;
}

export interface Message {
  id?: string;
  messageId?: string;
  to: string;
  from?: string;
  body?: string;
  segment?: string;
  status: MessageStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface MessageStatusResponse {
  messageId: string;
  status: MessageStatus;
  lastUpdatedAt?: string;
}

export interface TraceEvent {
  ts: string;
  type: string;
  attemptIndex?: number;
  provider?: string;
  error?: NormalizedError;
  payload?: Record<string, unknown>;
}

export interface TraceTimeline {
  messageId: string;
  events: TraceEvent[];
}

export interface NormalizedError {
  category: string;
  code?: string;
  message?: string;
  recommendedAction?: string;
}

export interface CreateWebhookRequest {
  url: string;
  events: string[];
  secret?: string;
}

export interface WebhookEndpoint {
  id: string;
  url: string;
  events: string[];
  status?: string;
  createdAt?: string;
  secretLast4?: string;
}

export interface ListWebhooksResponse {
  items: WebhookEndpoint[];
}
