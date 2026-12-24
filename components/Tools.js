"use client";
import { useEffect, useState } from "react";

export function LangButton() {
  const set = (l) => {
    document.documentElement.dataset.lang = l;
    try { localStorage.setItem("lang", l); } catch {}
  };
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "en") set("en"); } catch {}
  }, []);
  return (
    <button className="small" onClick={() => set(document.documentElement.dataset.lang === "en" ? "bn" : "en")}>
      <span className="bn">English</span><span className="en">বাংলা</span>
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
