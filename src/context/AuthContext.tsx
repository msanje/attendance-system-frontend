import { createContext } from "react";

export type UserRole = "student" | "teacher" | null;
export type User = {
  id: string;
  password_hash: string;
  role: NonNullable<UserRole>;
};

export interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
