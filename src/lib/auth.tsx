import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  limit,
} from "firebase/firestore";
import { db } from "./firebase";

export type AppUser = {
  id: string;
  fullName: string;
  email: string;
};

type AuthCtx = {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (
    fullName: string,
    email: string,
    password: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);
const STORAGE_KEY = "aibv_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {}
    setLoading(false);
  }, []);

  const login: AuthCtx["login"] = async (email, password) => {
    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", email.toLowerCase().trim()),
        limit(1),
      );
      const snap = await getDocs(q);
      if (snap.empty) return { ok: false, error: "Invalid credentials" };
      const docSnap = snap.docs[0];
      const data = docSnap.data() as { fullName: string; email: string; password: string };
      if (data.password !== password) return { ok: false, error: "Invalid credentials" };
      const u: AppUser = { id: docSnap.id, fullName: data.fullName, email: data.email };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e?.message ?? "Login failed" };
    }
  };

  const register: AuthCtx["register"] = async (fullName, email, password) => {
    try {
      const emailNorm = email.toLowerCase().trim();
      const q = query(collection(db, "users"), where("email", "==", emailNorm), limit(1));
      const snap = await getDocs(q);
      if (!snap.empty) return { ok: false, error: "Email already registered" };
      const ref = await addDoc(collection(db, "users"), {
        fullName,
        email: emailNorm,
        password,
      });
      const u: AppUser = { id: ref.id, fullName, email: emailNorm };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return { ok: true };
    } catch (e: any) {
      return { ok: false, error: e?.message ?? "Registration failed" };
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used inside AuthProvider");
  return v;
}
