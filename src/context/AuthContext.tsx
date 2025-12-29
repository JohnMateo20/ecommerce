"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (usernameOrEmail: string, password: string) => Promise<boolean>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  updateAvatar: (avatarUrl: string) => void;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

const API_URL = "/ecommerce/api";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("nikols_user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.error("Error loading user:", error);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem("nikols_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("nikols_user");
        localStorage.removeItem("nikols_token");
      }
    } catch (error) {
      console.error("Error saving user:", error);
    }
  }, [user]);

  const login = async (usernameOrEmail: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/auth/login.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });

      const text = await response.text();
      try {
        const data = JSON.parse(text);
        if (data.success && data.user) {
          setUser(data.user);
          if (data.token) {
            localStorage.setItem("nikols_token", data.token);
          }
          return true;
        }
        console.error("Login fallido:", data.error);
        return false;
      } catch (e) {
        console.error("Error parseando respuesta del servidor:", text);
        return false;
      }
    } catch (error) {
      console.error("Error de red en login:", error);
      return false;
    }
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await fetch(`${API_URL}/auth/register.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const text = await response.text();
      try {
        const result = JSON.parse(text);
        if (result.success && result.user) {
          setUser(result.user);
          return { success: true };
        }
        return { success: false, error: result.error || "Error al crear la cuenta" };
      } catch (e) {
        console.error("Error parseando respuesta de registro:", text);
        return { success: false, error: "Error del servidor: " + text.substring(0, 50) };
      }
    } catch (error) {
      console.error("Error en registro:", error);
      return { success: false, error: "Error de conexión" };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("nikols_user");
    localStorage.removeItem("nikols_token");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
    }
  };

  const updateAvatar = (avatarUrl: string) => {
    updateProfile({ avatar: avatarUrl });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        updateAvatar,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
