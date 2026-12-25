"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { districts } from "../../lib/districts";
import { bnError } from "../../lib/errors";

export default function Register() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const [ref, setRef] = useState("");
  useEffect(() => setRef(new URLSearchParams(window.location.search).get("ref") || ""), []);

  async function submit(e) {
    e.preventDefault();
    const { email, password, ...data } = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setMsg("অপেক্ষা করুন...");
    const res = await supabase.auth.signUp({ email, password, options: { data } });
    if (res.data?.session) return window.location.assign("/dashboard");
    setBusy(false);
    setMsg(res.error ? bnError(res.error) : "ইমেইল দেখে অ্যাকাউন্ট নিশ্চিত করুন।");
  }

  return (
    <main className="auth">
      <h2>সদস্য নিবন্ধন</h2>
      <form onSubmit={submit}>
        <label>পূর্ণ নাম<input name="full_name" autoComplete="name" maxLength={80} required /></label>
        <label>মোবাইল নম্বর<input name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="01[3-9][0-9]{8}" title="১১ সংখ্যার মোবাইল নম্বর, যেমন 01712345678" placeholder="01XXXXXXXXX" required /></label>
        <label>জেলা
          <select name="district" defaultValue="" required>
            <option value="" disabled>জেলা বেছে নিন</option>
            {districts.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label>রেফারেল কোড (ঐচ্ছিক)<input name="referred_by" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="KQ-0001" /></label>
        <label>ইমেইল<input name="email" type="email" autoComplete="email" required /></label>
        <label>পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)<input name="password" type={show ? "text" : "password"} autoComplete="new-password" minLength={8} required /></label>
        <label className="check"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> পাসওয়ার্ড দেখুন</label>
        <button disabled={busy}>নিবন্ধন করুন</button>
      </form>
      <p role="status">{msg}</p>
      <p>আগে থেকেই সদস্য? <a href="/login">লগইন করুন</a></p>
    </main>
  );
}
