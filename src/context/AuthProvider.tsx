import { type ReactNode, useEffect, useState } from "react";
import { AuthContext, type User } from "./AuthContext";

type AuthProviderProps = {
  children: ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const login = (newToken: string) => {
    localStorage.setItem("attendance_token", newToken);

    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem("attendance_token");

    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const getToken = () => {
      const result = localStorage.getItem("attendance_token");

      return result;
    };

    const storedToken = getToken();
    if (!storedToken) {
      setLoading(false);

      return;
    }

    setToken(storedToken);
  }, []);

  useEffect(() => {
    if (!token) return;

    const load = async () => {
      try {
        const res = await fetch("http://localhost:3000/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Invalid token");
        }

        const data = await res.json();

        setUser(data.user);
      } catch {
        localStorage.removeItem("attendance_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
