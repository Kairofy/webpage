import React from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { authService } from "../services/auth.binding"
import { useLogin } from "./useLogin"

const wrapperFor = (queryClient: QueryClient) =>
  function Wrapper({ children }: { children: React.ReactNode }) {
    return React.createElement(QueryClientProvider, { client: queryClient }, children)
  }

describe("useLogin", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("does not throw when login resolves with an empty payload", async () => {
    vi.spyOn(authService, "login").mockResolvedValueOnce({})
    const queryClient = new QueryClient()
    const { result } = renderHook(() => useLogin(), { wrapper: wrapperFor(queryClient) })

    await expect(
      result.current.mutateAsync({ email: "a@b.co", password: "secret123" }),
    ).resolves.toEqual({})
  })
})
