import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./auth";

export type Brand = {
  id?: string;
  userId: string;
  brandName: string;
  websiteUrl: string;
  industry: string;
  description: string;
  pricingDetails: string;
  productFeatures: string;
  policies: string;
  competitors: string[];
  monitoredPlatforms: string[];
};

type BrandCtx = {
  brand: Brand | null;
  loading: boolean;
  refresh: () => Promise<void>;
  save: (data: Omit<Brand, "userId" | "id">) => Promise<Brand>;
};

const Ctx = createContext<BrandCtx | null>(null);

export function BrandProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchBrand = async (userId: string) => {
    const q = query(
      collection(db, "brands"),
      where("userId", "==", userId),
      limit(1),
    );
    const snap = await getDocs(q);
    if (snap.empty) return null;
    const d = snap.docs[0];
    return { id: d.id, ...(d.data() as Omit<Brand, "id">) };
  };

  const refresh = async () => {
    if (!user) {
      setBrand(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      setBrand(await fetchBrand(user.id));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const save: BrandCtx["save"] = async (data) => {
    if (!user) throw new Error("Not authenticated");
    const existing = brand ?? (await fetchBrand(user.id));
    const id = existing?.id ?? doc(collection(db, "brands")).id;
    const record: Brand = { id, userId: user.id, ...data };
    await setDoc(doc(db, "brands", id), {
      userId: record.userId,
      brandName: record.brandName,
      websiteUrl: record.websiteUrl,
      industry: record.industry,
      description: record.description,
      pricingDetails: record.pricingDetails,
      productFeatures: record.productFeatures,
      policies: record.policies,
      competitors: record.competitors,
      monitoredPlatforms: record.monitoredPlatforms,
    });
    setBrand(record);
    return record;
  };

  return (
    <Ctx.Provider value={{ brand, loading, refresh, save }}>
      {children}
    </Ctx.Provider>
  );
}

export function useBrand() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBrand must be used inside BrandProvider");
  return v;
}

/** Convenient brand-name fallback for UI labels. */
export function useBrandName() {
  const { brand } = useBrand();
  return brand?.brandName?.trim() || "Your Brand";
}