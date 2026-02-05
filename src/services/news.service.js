import { db } from "./firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  getDoc,
  query,
  orderBy,
  serverTimestamp,
  increment,
} from "firebase/firestore";

/* =========================
   ADMIN
========================= */

export const getAllNews = async () => {
  const q = query(collection(db, "news"), orderBy("publishedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getNewsById = async (id) => {
  if (!id) return null; // 🔴 GUARD
  const ref = doc(db, "news", id);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

export const createNews = async (data) => {
  return await addDoc(collection(db, "news"), {
    ...data,
    views: 0,
    publishedAt: serverTimestamp(),
  });
};

export const updateNews = async (id, data) => {
  if (!id) return; // 🔴 GUARD
  const ref = doc(db, "news", id);
  return await updateDoc(ref, data);
};

export const deleteNews = async (id) => {
  if (!id) return; // 🔴 GUARD
  return await deleteDoc(doc(db, "news", id));
};

/* =========================
   PUBLIC
========================= */

export const incrementViews = async (newsId) => {
  if (!newsId) {
    console.warn("incrementViews dibatalkan: id undefined");
    return;
  }
  const ref = doc(db, "news", newsId);
  await updateDoc(ref, {
    views: increment(1),
  });
};
