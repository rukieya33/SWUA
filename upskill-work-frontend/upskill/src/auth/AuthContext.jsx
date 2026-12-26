import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { get, post } from "../api/client";

const AuthContext = createContext(null);
const IDLE_MS = 15 * 60 * 1000;
const ACTIVE_KEY = "lastActive"; // a timestamp only, never a token

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const expire = () => setUser(null);
    window.addEventListener("auth:expired", expire);
    get("/auth/me").then(setUser).catch(expire).finally(() => setLoading(false));
    return () => window.removeEventListener("auth:expired", expire);
  }, []);

  const login = useCallback(async (email, password) => {
    await post("/auth/login", { email, password });
    setUser(await get("/auth/me"));
  }, []);

  const register = useCallback((data) => post("/auth/register", data), []);

  const logout = useCallback(async () => {
    try {
      await post("/auth/logout");
    } catch (err) {
      if (err.status !== 401) throw err; // session may still be alive
    }
    setUser(null);
  }, []);

  // Sign out after inactivity across all tabs.
  useEffect(() => {
    if (!user) return;
    const touch = () => localStorage.setItem(ACTIVE_KEY, String(Date.now()));
    const events = ["pointerdown", "keydown", "scroll"];
    touch();
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    const id = setInterval(() => {
      if (Date.now() - Number(localStorage.getItem(ACTIVE_KEY)) > IDLE_MS) {
        logout().catch(() => {});
      }
    }, 30000);
    return () => {
      clearInterval(id);
      events.forEach((e) => window.removeEventListener(e, touch));
    };
  }, [user, logout]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
