"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { api, SESSION_TOKEN_KEY } from "../lib/api";

import type {
  AuthResponse,
  AuthUser,
  CurrentUserResponse,
} from "../types/auth";

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Recuperar la sesión al cargar la aplicación.
  useEffect(() => {
    const restoreSession = async () => {
      const token = sessionStorage.getItem(SESSION_TOKEN_KEY);

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get<CurrentUserResponse>("/auth/me");
        setUser(response.data.user);
      } catch {
        sessionStorage.removeItem(SESSION_TOKEN_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  // Registrar un usuario nuevo.
  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const response = await api.post<AuthResponse>("/auth/register", {
        name,
        email,
        password,
      });

      sessionStorage.setItem(SESSION_TOKEN_KEY, response.data.token);
      setUser(response.data.user);
    },
    []
  );

  // Iniciar sesión.
  const login = useCallback(async (email: string, password: string) => {
    const response = await api.post<AuthResponse>("/auth/login", {
      email,
      password,
    });

    sessionStorage.setItem(SESSION_TOKEN_KEY, response.data.token);
    setUser(response.data.user);
  }, []);

  // Cerrar sesión.
  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_TOKEN_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      register,
      login,
      logout,
    }),
    [user, loading, register, login, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook para utilizar la autenticación desde los componentes.
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth debe utilizarse dentro de un AuthProvider"
    );
  }

  return context;
}