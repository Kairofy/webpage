import { AuthServiceImpl } from "./impl/auth.service.impl"
import type { AuthService } from "./auth.service"

export const authService: AuthService = new AuthServiceImpl()
