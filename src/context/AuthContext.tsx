import { createContext } from "react";

export type UserRole = "student" | "teacher" | null;

export interface AuthContextValue {
  user: UserRole;
  token: string | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
