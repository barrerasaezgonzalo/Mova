export interface Task {
  id: string;
  title: string;
  featured: boolean;
  dueDate: string;
  note: string;
  completed: boolean;
  quadrant: QuadrantId;
}

export type InsightsMap = Record<QuadrantId, string>;
export type LoadingMap = Record<QuadrantId, boolean>;

export interface SerializedTaskPayload {
  id: string;
  title: string;
  quadrant: QuadrantId;
  completed: boolean;
  featured: boolean;
  dueDate: string | null;
}

export interface InsightsResponse {
  insight?: string;
  error?: string;
}

export interface ImproveNoteRequest {
  title?: unknown;
  dueDate?: unknown;
  featured?: unknown;
  note?: unknown;
}

export interface GroqChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
}

export type QuadrantId = "INBOX" | "ACTION" | "QUEUED" | "IDEAS";

interface RawTaskPayload {
  id?: unknown;
  title?: unknown;
  quadrant?: unknown;
  completed?: unknown;
  featured?: unknown;
  dueDate?: unknown;
}

export interface TaskPayload {
  id: string;
  title: string;
  quadrant: QuadrantId;
  completed: boolean;
  featured: boolean;
  dueDate: string | null;
}

export interface QuadrantInsightsRequest {
  quadrant?: unknown;
  tasks?: RawTaskPayload[];
}
