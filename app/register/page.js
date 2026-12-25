"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Register() {
  const [msg, setMsg] = useState("");
  const [ref, setRef] = useState("");
  useEffect(() => setRef(new URLSearchParams(window.location.search).get("ref") || ""), []);
  async function submit(e) {
    e.preventDefault();
    const { email, password, ...data } = Object.fromEntries(new FormData(e.target));
    setMsg("অপেক্ষা করুন...");
    const res = await supabase.auth.signUp({ email, password, options: { data } });
    if (res.error) setMsg("নিবন্ধন হয়নি: " + res.error.message);
    else if (res.data.session) window.location.href = "/dashboard";
    else setMsg("ইমেইল দেখে অ্যাকাউন্ট নিশ্চিত করুন।");
  }
  return (
    <main>
      <h2>সদস্য নিবন্ধন</h2>
      <form onSubmit={submit}>
        <label>পূর্ণ নাম<input name="full_name" required /></label>
        <label>মোবাইল নম্বর<input name="phone" type="tel" required /></label>
        <label>জেলা<input name="district" required /></label>
        <label>রেফারেল কোড (ঐচ্ছিক)<input name="referred_by" value={ref} onChange={(e) => setRef(e.target.value)} /></label>
        <label>ইমেইল<input name="email" type="email" required /></label>
        <label>পাসওয়ার্ড<input name="password" type="password" minLength={8} required /></label>
        <button>নিবন্ধন করুন</button>
      </form>
      <p role="status">{msg}</p>
    </main>
  );
}
