"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import PasswordInput from "../../components/PasswordInput";
import T from "../../components/T";
import { bnError } from "../../lib/errors";

export default function Login() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setMsg(<T bn="অপেক্ষা করুন..." en="Please wait..." ar="يرجى الانتظار..." />);
    const { error } = await supabase.auth.signInWithPassword(values);
    if (!error) return window.location.assign("/dashboard");
    setBusy(false);
    setMsg(bnError(error));
  }

  return (
    <main className="auth">
      <h2><T bn="সদস্য লগইন" en="Member login" ar="دخول الأعضاء" /></h2>
      <form onSubmit={submit}>
        <label><T bn="ইমেইল" en="Email" ar="البريد الإلكتروني" /><input name="email" type="email" autoComplete="email" required /></label>
        <label><T bn="পাসওয়ার্ড" en="Password" ar="كلمة المرور" /><PasswordInput name="password" autoComplete="current-password" required/></label>
        <button disabled={busy}><T bn="লগইন" en="Log in" ar="تسجيل الدخول" /></button>
      </form>
      <p role="status">{msg}</p>
      <p><a href="/register"><T bn="নতুন সদস্য নিবন্ধন" en="New member registration" ar="تسجيل عضو جديد" /></a> · <T bn="পাসওয়ার্ড ভুলে গেলে" en="Forgot password?" ar="نسيت كلمة المرور؟" /> <a href="tel:01758681888"><T bn="অফিসে কল করুন" en="Call the office" ar="اتصل بالمكتب" /></a></p>
    </main>
  );
}
