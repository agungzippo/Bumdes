import { useEffect, useState } from "react";
import { loadDB, type User } from "./store";

const KEY = "bumdes_session_v1";

export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function signIn(email: string, password: string): User | null {
  const db = loadDB();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.aktif);
  if (!user) return null;

  if (user.password && user.password !== password) return null;

  localStorage.setItem(KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("bumdes:auth"));
  return user;
}

export function signOut() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("bumdes:auth"));
}

export function useSession() {
  const [user, setUser] = useState<User | null>(() => getSession());
  useEffect(() => {
    const refresh = () => setUser(getSession());
    window.addEventListener("bumdes:auth", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("bumdes:auth", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return user;
}

export function useOnline() {
  const [online, setOnline] = useState(typeof navigator !== "undefined" ? navigator.onLine : true);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}
