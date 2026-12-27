"use client";
import { useSyncExternalStore } from "react";

let lang = "bn";
const subs = new Set();
const subscribe = (f) => {
  subs.add(f);
  return () => subs.delete(f);
};
export function setLang(next) {
  lang = next;
  document.documentElement.lang = next;
  try { localStorage.setItem("lang", next); } catch {}
  subs.forEach((f) => f());
}
export const useLang = () => useSyncExternalStore(subscribe, () => lang, () => "bn");

// শুধু বেছে নেওয়া ভাষাটিই দেখায়
export default function T({ bn, en }) {
  return useLang() === "en" ? en : bn;
}
