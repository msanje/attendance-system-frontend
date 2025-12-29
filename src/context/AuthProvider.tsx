import { type ReactNode, useEffect, useState } from "react";
import { AuthContext, type UserRole } from "./AuthContext";

type AuthProviderProps = {
  children: ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserRole>(null);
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

    const load = async () => {
      const storedToken = getToken();
      if (!storedToken) {
        setLoading(false);

        return;
      }

      setToken(storedToken);

      try {
        const res = await fetch("http://localhost:3000/me", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${storedToken}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Invalid token");
        }

        const data = await res.json();
        console.log("data from AuthProvider: ", data);

        setUser(data.user.role);
      } catch {
        localStorage.removeItem("attendance_token");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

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
