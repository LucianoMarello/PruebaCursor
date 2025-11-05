import { api } from "@/utils/api";
import { LoginCredentials, AuthResponse } from "@/types/auth";

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Mock API - En producción, esto sería una llamada real
    if (
      credentials.email === "admin@example.com" &&
      credentials.password === "admin123"
    ) {
      const mockResponse: AuthResponse = {
        token: "mock-jwt-token-" + Date.now(),
        user: {
          id: "1",
          email: credentials.email,
          name: "Admin User",
          role: "admin",
        },
      };
      return Promise.resolve(mockResponse);
    }

    // Simular llamada API
    const response = await api.post<AuthResponse>("/auth/login", credentials);
    return response.data;
  },

  logout: async (): Promise<void> => {
    // Mock - En producción, invalidar token en servidor
    return Promise.resolve();
  },

  getCurrentUser: async () => {
    // Mock API
    const response = await api.get("/auth/me");
    return response.data;
  },
};
