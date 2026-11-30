import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "./lib";

type AuthValue = {
  authed: boolean;
  username: string | null;
  login: (token: string, username: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem("chapter25.token"));
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setUsername(null);
      return;
    }
    api<{ username: string }>("/api/auth/me")
      .then((me) => setUsername(me.username))
      .catch(() => {
        sessionStorage.removeItem("chapter25.token");
        setToken(null);
      });
  }, [token]);

  const value = useMemo<AuthValue>(
    () => ({
      authed: Boolean(token && username),
      username,
      login: (next, name) => {
        sessionStorage.setItem("chapter25.token", next);
        setToken(next);
        setUsername(name);
      },
      logout: () => {
        sessionStorage.removeItem("chapter25.token");
        setToken(null);
        setUsername(null);
      },
    }),
    [token, username],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("Auth missing");
  return value;
}
