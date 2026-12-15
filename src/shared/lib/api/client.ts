import { API_BASE_URL } from "./config"
import { ApiError, apiErrorFrom } from "./errors"

type QueryParams = Record<string, string | number | boolean | undefined>

export type RequestOptions = Omit<RequestInit, "method" | "body"> & {
  params?: QueryParams
}

export type ApiClientOptions = {
  baseUrl?: string
}

export class ApiClient {
  private readonly baseUrl: string

  constructor({ baseUrl = API_BASE_URL }: ApiClientOptions = {}) {
    this.baseUrl = baseUrl
  }

  get<T>(path: string, opts?: RequestOptions): Promise<T> {
    return this.request<T>("GET", path, opts)
  }

  post<T>(path: string, body?: unknown, opts?: RequestOptions): Promise<T> {
    return this.request<T>("POST", path, {
      ...opts,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  }

  put<T>(path: string, body?: unknown, opts?: RequestOptions): Promise<T> {
    return this.request<T>("PUT", path, {
      ...opts,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  }

  patch<T>(path: string, body?: unknown, opts?: RequestOptions): Promise<T> {
    return this.request<T>("PATCH", path, {
      ...opts,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  }

  del<T>(path: string, opts?: RequestOptions): Promise<T> {
    return this.request<T>("DELETE", path, opts)
  }

  private url(path: string, params?: QueryParams): string {
    const base = this.baseUrl.replace(/\/$/, "")
    const full = path.startsWith("http") ? path : `${base}${path}`
    if (!params) return full

    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) search.set(key, String(value))
    }

    const query = search.toString()
    return query ? `${full}?${query}` : full
  }

  private async request<T>(
    method: string,
    path: string,
    options: RequestInit & { params?: QueryParams } = {},
  ): Promise<T> {
    if (!this.baseUrl) {
      throw new ApiError("No se pudo conectar con el servidor", null, null)
    }

    const { params, ...init } = options
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(init.headers as Record<string, string>),
    }

    let res: Response
    try {
      res = await fetch(this.url(path, params), {
        ...init,
        method,
        headers,
        credentials: "include",
      })
    } catch {
      throw new ApiError(`No se pudo conectar con el servidor - ${path}`, null, null)
    }

    if (!res.ok) {
      throw apiErrorFrom({
        status: res.status,
        statusText: res.statusText,
        body: await res.text().catch(() => ""),
        path,
      })
    }

    if (res.status === 204) return undefined as T

    const contentType = res.headers.get("content-type") ?? ""
    if (contentType.includes("application/json")) {
      return (await res.json()) as T
    }

    const text = await res.text()
    return (text || undefined) as T
  }
}

export const apiClient = new ApiClient()
