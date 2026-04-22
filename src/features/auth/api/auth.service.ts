// src/features/auth/api/auth.service.ts

export interface User {
  id: string;
  nickname: string;
  avatar_url: string;
  email: string;
}

export interface LoginResponse {
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  nickname: string;
}

export interface VerifyOtpData {
  otp: string;
}

const API_URL = 'https://mshhq829-3000.use2.devtunnels.ms'; // Cambiar por la URL real del backend

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error al iniciar sesión');
    }

    return response.json();
  },

  register: async (credentials: RegisterCredentials): Promise<void> => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error al registrarse');
    }
  },

  verifyOtp: async (data: VerifyOtpData): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error al verificar OTP');
    }

    return response.json();
  },

  resendOtp: async (): Promise<void> => {
    const response = await fetch(`${API_URL}/auth/resend-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error al reenviar OTP');
    }
  },

  logout: async (): Promise<void> => {
    // Implementar si hay logout en backend
  },

  getMe: async (): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('No autenticado');
    }

    return response.json();
  },
};
