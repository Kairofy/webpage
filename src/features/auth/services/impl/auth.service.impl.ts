import { apiClient } from "@/shared/lib/api/client"
import type { LoginRequest, LoginResponse } from "../../dto/login.dto"
import type { RegistrationRequest, RegistrationResponse } from "../../dto/registration.dto"
import type { AuthSession } from "../../dto/session.dto"
import type { ResendOtpResponse, VerifyOtpRequest } from "../../dto/verify-otp.dto"
import type { AuthService } from "../auth.service"

const BASE = "/auth"

export class AuthServiceImpl implements AuthService {
  getSession(): Promise<AuthSession> {
    return apiClient.get<AuthSession>(`${BASE}/me`)
  }

  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse | undefined>(`${BASE}/login`, data)
    return response ?? {}
  }

  logout(): Promise<void> {
    return apiClient.post<void>(`${BASE}/logout`)
  }

  register(data: RegistrationRequest): Promise<RegistrationResponse> {
    return apiClient.post<RegistrationResponse>(`${BASE}/register`, data)
  }

  verifyOtp(data: VerifyOtpRequest): Promise<void> {
    return apiClient.post<void>(`${BASE}/register/verify`, data)
  }

  resendOtp(): Promise<ResendOtpResponse> {
    return apiClient.post<ResendOtpResponse>(`${BASE}/register/resend`)
  }
}
