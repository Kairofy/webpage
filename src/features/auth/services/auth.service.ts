import type { LoginRequest, LoginResponse } from "../dto/login.dto"
import type { RegistrationRequest, RegistrationResponse } from "../dto/registration.dto"
import type { AuthSession } from "../dto/session.dto"
import type { ResendOtpResponse, VerifyOtpRequest } from "../dto/verify-otp.dto"

export interface AuthService {
  getSession(): Promise<AuthSession>
  login(data: LoginRequest): Promise<LoginResponse>
  logout(): Promise<void>
  register(data: RegistrationRequest): Promise<RegistrationResponse>
  verifyOtp(data: VerifyOtpRequest): Promise<void>
  resendOtp(): Promise<ResendOtpResponse>
}
