"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const [msg, setMsg] = useState("");
  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    setMsg("অপেক্ষা করুন...");
    const { error } = await supabase.auth.signInWithPassword(f);
    if (error) setMsg("লগইন হয়নি: " + error.message);
    else window.location.href = "/dashboard";
  }
  return (
    <main>
      <h2>সদস্য লগইন</h2>
      <form onSubmit={submit}>
        <label>ইমেইল<input name="email" type="email" required /></label>
        <label>পাসওয়ার্ড<input name="password" type="password" required /></label>
        <button>লগইন</button>
      </form>
      <p role="status">{msg}</p>
      <p><a href="/register">নতুন সদস্য নিবন্ধন</a></p>
    </main>
  );
}
