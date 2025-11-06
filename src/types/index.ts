import type React from "react";

// User Types
export interface User {
  id: number;
  username: string;
  password: string;
  role: "admin" | "user";
  name: string;
}

// Employee Types
export interface Employee {
  id: number;
  name: string;
  role: string;
  department: string;
  managerId: number | null;
}

// Auth Context Types
export interface AuthContextType {
  user: Omit<User, "password"> | null;
  login: (
    username: string,
    password: string
  ) => { success: boolean; error?: string };
  logout: () => void;
  loading: boolean;
}

// Theme Context Types
export type ThemeAction = { type: "TOGGLE_THEME" };

export interface ThemeState {
  isDark: boolean;
}

export interface ThemeContextType {
  isDark: boolean;
  dispatch: React.Dispatch<ThemeAction>;
}

