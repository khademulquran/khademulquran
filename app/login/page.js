"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { bnError } from "../../lib/errors";

export default function Login() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setMsg("অপেক্ষা করুন...");
    const { error } = await supabase.auth.signInWithPassword(values);
    if (!error) return window.location.assign("/dashboard");
    setBusy(false);
    setMsg(bnError(error));
  }

  return (
    <main className="auth">
      <h2>সদস্য লগইন</h2>
      <form onSubmit={submit}>
        <label>ইমেইল<input name="email" type="email" autoComplete="email" required /></label>
        <label>পাসওয়ার্ড<input name="password" type={show ? "text" : "password"} autoComplete="current-password" required /></label>
        <label className="check"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> পাসওয়ার্ড দেখুন</label>
        <button disabled={busy}>লগইন</button>
      </form>
      <p role="status">{msg}</p>
      <p><a href="/register">নতুন সদস্য নিবন্ধন</a> · পাসওয়ার্ড ভুলে গেলে <a href="tel:01758681888">অফিসে কল করুন</a></p>
    </main>
  );
}
