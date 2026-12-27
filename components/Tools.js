"use client";
import { useEffect, useState } from "react";
import { setLang, useLang } from "./T";

export function LangButton() {
  const lang = useLang();
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch {}
  }, []);
  return (
    <button className="small" onClick={() => setLang(lang === "en" ? "bn" : "en")}>
      {lang === "en" ? "বাংলা" : "English"}
    </button>
  );
}

export function ShareButton() {
  const [done, setDone] = useState(false);
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: document.title, url });
      else { await navigator.clipboard.writeText(url); setDone(true); }
    } catch {}
  }
  return <button className="small" onClick={share}>{done ? "✓ Link copied" : "🔗 Share"}</button>;
}

export function Menu({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        {open ? "✕" : "☰"}
      </button>
      <div className={open ? "menu open" : "menu"} onClick={(e) => e.target.closest("a") && setOpen(false)}>
        {children}
      </div>
    </>
  );
}
