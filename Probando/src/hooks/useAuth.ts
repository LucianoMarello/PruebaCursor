import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "@/store/authStore";
import { authApi } from "@/api/auth";
import { LoginCredentials } from "@/types/auth";

export const useAuth = () => {
  const navigate = useNavigate();
  const { login, logout, isAuthenticated, user } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      login(data.token, data.user);
      navigate("/dashboard");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      logout();
      navigate("/login");
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return {
    login: loginMutation.mutate,
    logout: handleLogout,
    isAuthenticated,
    user,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
  };
};
