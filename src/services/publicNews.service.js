import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
} from "firebase/firestore";

// 🔥 HEADLINE (1 berita utama)
export const getHeadlineNews = async () => {
  const q = query(
    collection(db, "news"),
    where("isHeadline", "==", true),
    orderBy("publishedAt", "desc"),
    limit(1),
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))[0] || null;
};

// 📰 BERITA TERBARU (GRID)
export const getLatestNews = async () => {
  const q = query(
    collection(db, "news"),
    orderBy("publishedAt", "desc"),
    limit(10),
  );

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// 🔥 TRENDING (BERDASARKAN VIEW)
export const getTrendingNews = async () => {
  const q = query(collection(db, "news"), orderBy("views", "desc"), limit(5));

  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};
