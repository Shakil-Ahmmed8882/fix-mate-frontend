const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

interface ApiSuccessShape<T> {
  success: true;
  message: string;
  data: T;
  meta?: PaginationMeta;
}

interface ApiErrorShape {
  success: false;
  message: string;
  errorDetails?: unknown;
}

export interface PaginatedResult<T> {
  data: T;
  meta: PaginationMeta;
}

export class ApiError extends Error {
  readonly status: number;
  readonly errorDetails?: unknown;

  constructor(message: string, status: number, errorDetails?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errorDetails = errorDetails;
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
  signal?: AbortSignal;
}

async function requestEnvelope<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiSuccessShape<T>> {
  const { method = "GET", body, token, signal } = options;

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  const payload = (await response.json().catch(() => null)) as
    | ApiSuccessShape<T>
    | ApiErrorShape
    | null;

  if (!response.ok || !payload || payload.success === false) {
    const message = payload?.message ?? "Something went wrong. Please try again.";
    const errorDetails = payload && "errorDetails" in payload ? payload.errorDetails : undefined;
    throw new ApiError(message, response.status, errorDetails);
  }

  return payload;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const envelope = await requestEnvelope<T>(path, options);
  return envelope.data;
}

export const apiClient = {
  get: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "POST", body }),
  patch: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "PATCH", body }),
  put: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "PUT", body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "DELETE" }),
  getPaginated: async <T>(
    path: string,
    options?: Omit<RequestOptions, "method" | "body">,
  ): Promise<PaginatedResult<T>> => {
    const envelope = await requestEnvelope<T>(path, { ...options, method: "GET" });
    return {
      data: envelope.data,
      meta: envelope.meta ?? { page: 1, limit: 0, total: 0, totalPage: 1 },
    };
  },
};
