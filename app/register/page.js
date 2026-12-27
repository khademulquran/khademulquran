"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import PasswordInput from "../../components/PasswordInput";
import { districts } from "../../lib/districts";
import T, { useLang } from "../../components/T";
import { bnError } from "../../lib/errors";

export default function Register() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState("");
  const lang = useLang();
  useEffect(() => setRef(new URLSearchParams(window.location.search).get("ref") || ""), []);

  async function submit(e) {
    e.preventDefault();
    const { email, password, ...data } = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    setMsg(<T bn="অপেক্ষা করুন..." en="Please wait..." ar="يرجى الانتظار..." />);
    const res = await supabase.auth.signUp({ email, password, options: { data } });
    if (res.data?.session) return window.location.assign("/dashboard");
    setBusy(false);
    setMsg(res.error ? bnError(res.error) : <T bn="ইমেইল দেখে অ্যাকাউন্ট নিশ্চিত করুন।" en="Check your email to confirm the account." ar="تحقق من بريدك لتأكيد الحساب." />);
  }

  return (
    <main className="auth">
      <h2><T bn="সদস্য নিবন্ধন" en="Member registration" ar="تسجيل الأعضاء" /></h2>
      <form onSubmit={submit}>
        <label><T bn="পূর্ণ নাম" en="Full name" ar="الاسم الكامل" /><input name="full_name" autoComplete="name" maxLength={80} required /></label>
        <label><T bn="মোবাইল নম্বর" en="Mobile number" ar="رقم الهاتف" /><input name="phone" type="tel" autoComplete="tel" inputMode="numeric" pattern="01[3-9][0-9]{8}" title={{ bn: "১১ সংখ্যার মোবাইল নম্বর, যেমন 01712345678", en: "11-digit mobile number, e.g. 01712345678", ar: "رقم من 11 خانة، مثل 01712345678" }[lang]} placeholder="01XXXXXXXXX" required /></label>
        <label><T bn="জেলা" en="District" ar="المحافظة" />
          <select name="district" defaultValue="" required>
            <option value="" disabled>{{ bn: "জেলা বেছে নিন", en: "Choose district", ar: "اختر المحافظة" }[lang]}</option>
            {districts.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label><T bn="রেফারেল কোড (ঐচ্ছিক)" en="Referral code (optional)" ar="رمز الإحالة (اختياري)" /><input name="referred_by" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="KQ-0001" /></label>
        <label><T bn="ইমেইল" en="Email" ar="البريد الإلكتروني" /><input name="email" type="email" autoComplete="email" required /></label>
        <label><T bn="পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" en="Password (at least 6 characters)" ar="كلمة المرور (6 أحرف على الأقل)" /><PasswordInput name="password" autoComplete="new-password" minLength={6} required/></label>
        <button disabled={busy}><T bn="নিবন্ধন করুন" en="Register" ar="سجّل" /></button>
      </form>
      <p role="status">{msg}</p>
      <p><T bn="আগে থেকেই সদস্য?" en="Already a member?" ar="عضو بالفعل؟" /> <a href="/login"><T bn="লগইন করুন" en="Log in" ar="سجّل الدخول" /></a></p>
    </main>
  );
}
