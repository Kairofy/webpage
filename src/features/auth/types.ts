export interface RegistrationRequest {
  email: string;
  password: string;
  nickname: string;
}

export interface RegistrationResponse {
  message: string;
}

export interface VerifyOtpRequest {
  otp: string;
}

export interface ResendOtpResponse {
  message: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  nickname: string;
  display_name: string;
  avatar_url: string;
}

export interface LoginResponse {
  user: User;
}

export interface ApiError {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errors?: Record<string, string[]>;
}
