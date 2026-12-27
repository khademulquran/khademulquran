"use client";
import { useSyncExternalStore } from "react";
import { ar as dict } from "../lib/ar";

let lang = "bn";
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
export function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  try { localStorage.setItem("lang", next); } catch {}
  subs.forEach((f) => f());
}
export const useLang = () => useSyncExternalStore(subscribe, () => lang, () => "bn");

// শুধু বেছে নেওয়া ভাষাটিই দেখায়
export default function T({ bn, en, ar }) {
  const l = useLang();
  if (l === "ar") return ar ?? dict[en] ?? en;
  return l === "en" ? en : bn;
}
