"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import PasswordInput from "../../components/PasswordInput";
import T, { useLang } from "../../components/T";
import { LangButton } from "../../components/Tools";
import DonateBox from "../../components/DonateBox";
import "./dashboard.css";

const menu = [["home", "🏠", "ড্যাশবোর্ড", "Dashboard"], ["card", "🪪", "পরিচয়পত্র", "ID card"],
  ["profile", "👤", "প্রোফাইল", "Profile"], ["ref", "🤝", "রেফারেল ও শেয়ার", "Referral & share"],
  ["settings", "⚙️", "সেটিংস", "Settings"]];
const fields = [["full_name", "পূর্ণ নাম", "Full name"], ["phone", "মোবাইল", "Mobile"], ["district", "জেলা", "District"],
  ["address", "ঠিকানা", "Address"], ["profession", "পেশা", "Profession"], ["education", "শিক্ষাগত যোগ্যতা", "Education"]];

export default function Dashboard() {
  const lang = useLang();
  const [p, setP] = useState(null);
  const [tab, setTab] = useState("home");
  const [count, setCount] = useState("…");
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const [months, setMonths] = useState([]);
  const [notices, setNotices] = useState([]);
  const [msg, setMsg] = useState(<T bn="লোড হচ্ছে..." en="Loading..." ar="جارٍ التحميل..." />);

  useEffect(() => {
    try { setDark(localStorage.getItem("dark") === "1"); } catch {}
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return window.location.replace("/login");
      const res = await supabase.from("profiles").select("*").eq("id", data.session.user.id).single();
      if (res.error) return setMsg(<><T bn="প্রোফাইল পাওয়া যায়নি" en="Profile not found" ar="لم يُعثر على الملف" />: {res.error.message}</>);
      setP(res.data);
      setMsg("");
      const n = await supabase.from("notices").select("*").order("id", { ascending: false }).limit(5);
      setNotices(n.data || []);
      const r = await supabase.rpc("my_referral_count");
      setCount(r.error ? "—" : r.data);
      const m = await supabase.rpc("my_referral_months");
      setMonths(m.error ? [] : m.data);
    })();
  }, []);

  const go = (k) => { setTab(k); setMsg(""); setOpen(false); };
  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }
  async function save(e) {
    e.preventDefault();
    const res = await supabase.from("profiles").update(Object.fromEntries(new FormData(e.target))).eq("id", p.id).select().single();
    if (res.error) return setMsg(<><T bn="সেভ হয়নি" en="Not saved" ar="لم يتم الحفظ" />: {res.error.message}</>);
    setP(res.data);
    setMsg(<T bn="সেভ হয়েছে ✓" en="Saved ✓" ar="تم الحفظ ✓" />);
  }
  async function changePassword(e) {
    e.preventDefault();
    const form = e.target;
    const { password, again } = Object.fromEntries(new FormData(form));
    if (password !== again) return setMsg(<T bn="দুটি পাসওয়ার্ড মেলেনি।" en="Passwords do not match." ar="كلمتا المرور غير متطابقتين." />);
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return setMsg(<><T bn="বদলানো যায়নি" en="Not changed" ar="لم يتم التغيير" />: {error.message}</>);
    form.reset();
    setMsg(<T bn="পাসওয়ার্ড বদলেছে ✓" en="Password changed ✓" ar="تم تغيير كلمة المرور ✓" />);
  }
  function toggleDark() {
    setDark(!dark);
    try { localStorage.setItem("dark", dark ? "0" : "1"); } catch {}
  }

  if (!p) return <main className="kq-load"><p>{msg}</p><button onClick={logout}><T bn="লগআউট" en="Log out" ar="خروج" /></button></main>;
  const id = "KQ-" + String(p.member_no).padStart(4, "0");
  const done = Math.round((fields.filter(([k]) => p[k]).length / fields.length) * 100);
  const loc = { bn: "bn-BD", en: "en-GB", ar: "ar" }[lang];
  const joined = new Date(p.created_at).toLocaleDateString(loc);
  const invite = { bn: `খাদেমুল কুরআনে যুক্ত হোন। রেফারেল কোড: ${id}`, en: `Join Khademul Quran. Referral code: ${id}`, ar: `انضم إلى خادم القرآن. رمز الإحالة: ${id}` }[lang];

  const bars = [5, 4, 3, 2, 1, 0].map((back) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - back);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    return { key, label: d.toLocaleDateString(loc, { month: "short" }), total: Number(months.find((m) => m.month === key)?.total || 0) };
  });
  const max = Math.max(1, ...bars.map((b) => b.total));

  async function share() {
    const url = `${window.location.origin}/register?ref=${id}`;
    try {
      if (navigator.share) await navigator.share({ text: invite, url });
      else { await navigator.clipboard.writeText(`${invite}\n${url}`); setMsg(<T bn="কপি হয়েছে ✓" en="Copied ✓" ar="تم النسخ ✓" />); }
    } catch {}
  }

  return (
    <div className={`kq ${dark ? "dark" : ""} ${open ? "open" : ""}`}>
      <aside>
        <a className="logo" href="/"><img src="/logo.svg" alt="" width="36" height="36" /> খাদেমুল কুরআন</a>
        {menu.map(([k, icon, bn, en]) => (
          <button key={k} className={tab === k ? "on" : ""} onClick={() => go(k)}>{icon} <T bn={bn} en={en} /></button>
        ))}
        <button className={tab === "donate" ? "on" : ""} onClick={() => go("donate")}>💚 <T bn="অনুদান" en="Donate" /></button>
        <button onClick={logout}>🚪 <T bn="লগআউট" en="Log out" /></button>
      </aside>

      <div className="main">
        <header className="top">
          <button className="burger2" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
          <a href="/">← <T bn="ওয়েবসাইট" en="Website" /></a>
          <span className="grow" />
          <LangButton />
          <button className="small" onClick={toggleDark}>{dark ? "☀️" : "🌙"}</button>
          <span className="avatar" title={p.full_name}>{(p.full_name || "?").charAt(0)}</span>
        </header>
        <div className="panel">
        <h2><T bn="স্বাগতম," en="Welcome," /> {p.full_name}</h2>

        {tab === "home" && (
          <>
            {p.status !== "approved" && (
              <p className="box">⏳ {p.status === "rejected" ? <T bn="আপনার আবেদন অনুমোদিত হয়নি। অফিসে যোগাযোগ করুন।" en="Your application was not approved. Contact the office." ar="لم تتم الموافقة على طلبك. تواصل مع المكتب." /> : <T bn="আপনার সদস্যপদ অনুমোদনের অপেক্ষায় আছে।" en="Your membership is awaiting approval." ar="عضويتك قيد المراجعة." />}</p>
            )}
            {notices.map((n) => <p className="box" key={n.id}>📢 {n.body}</p>)}
            <div className="stats">
              <div className="s1"><b>{id}</b><T bn="সদস্য আইডি" en="Member ID" /></div>
              <div className="s2"><b>{count}</b><T bn="আপনার রেফারেল" en="Your referrals" /></div>
              <div className="s3"><b>{done}%</b><T bn="প্রোফাইল সম্পূর্ণ" en="Profile complete" /></div>
              <div className="s4"><b>{joined}</b><T bn="যোগদানের তারিখ" en="Joined" /></div>
            </div>
            <div className="charts">
              <div className="box">
                <h3><T bn="মাসভিত্তিক রেফারেল" en="Referrals by month" /></h3>
                <div className="chart">
                  {bars.map((x) => (
                    <div key={x.key}><b>{x.total}</b><i style={{ height: `${(x.total / max) * 100}%` }} /><small>{x.label}</small></div>
                  ))}
                </div>
              </div>
              <div className="box">
                <h3><T bn="প্রোফাইল" en="Profile" /></h3>
                <div className="donut" style={{ background: `conic-gradient(#1aa67c ${done}%, var(--line) 0)` }}><span>{done}%</span></div>
              </div>
            </div>
            <div className="box">
              <h3><T bn="দ্রুত কাজ" en="Quick actions" /></h3>
              <p className="row">
                <button onClick={() => go("card")}><T bn="পরিচয়পত্র দেখুন" en="View ID card" /></button>
                <button onClick={() => go("profile")}><T bn="প্রোফাইল পূরণ করুন" en="Complete profile" /></button>
                <button onClick={share}><T bn="শেয়ার করুন" en="Share" /></button>
              </p>
            </div>
          </>
        )}

        {tab === "card" && p.status !== "approved" && <p className="box"><T bn="অনুমোদনের পর পরিচয়পত্র পাওয়া যাবে।" en="The ID card is available after approval." ar="تتوفر البطاقة بعد الموافقة." /></p>}

        {tab === "card" && p.status === "approved" && (
          <>
            <div className="idcard">
              <div className="idhead"><img src="/logo.svg" alt="" width="40" height="40" /><strong>খাদেমুল কুরআন</strong></div>
              <h3>{p.full_name}</h3>
              <p><T bn="সদস্য আইডি" en="Member ID" ar="رقم العضوية" />: <strong>{id}</strong><br /><T bn="মোবাইল" en="Mobile" ar="الهاتف" />: {p.phone}<br /><T bn="জেলা" en="District" ar="المحافظة" />: {p.district}<br /><T bn="যোগদান" en="Joined" ar="الانضمام" />: {joined}</p>
              <small>গভঃ রেজিঃ নং CRA-31533</small>
            </div>
            <button onClick={() => window.print()}><T bn="প্রিন্ট / PDF" en="Print / PDF" /></button>
          </>
        )}

        {tab === "profile" && (
          <form className="box" onSubmit={save}>
            {fields.map(([k, bn, en]) => (
              <label key={k}><T bn={bn} en={en} /><input name={k} defaultValue={p[k] || ""} required={k === "full_name" || k === "phone"} /></label>
            ))}
            <button><T bn="সেভ করুন" en="Save" /></button>
          </form>
        )}

        {tab === "ref" && (
          <div className="box">
            <p><T bn="রেফারেল কোড" en="Referral code" />: <strong>{id}</strong></p>
            <p><T bn="আপনার মাধ্যমে যুক্ত" en="Joined through you" />: <strong>{count}</strong></p>
            <p className="row">
              <button onClick={share}><T bn="শেয়ার করুন" en="Share" /></button>
              <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(`${invite} https://khademulquranbd.com/register?ref=${id}`)}`}>WhatsApp</a>
              <a className="btn" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://khademulquranbd.com/register?ref=${id}`)}`}>Facebook</a>
            </p>
          </div>
        )}

        {tab === "settings" && (
          <>
            <div className="box">
              <h3><T bn="ভাষা ও রং" en="Language & theme" /></h3>
              <p className="row">
                <LangButton />
                <button onClick={toggleDark}>{dark ? "☀️ Light" : "🌙 Dark"}</button>
              </p>
            </div>
            <form className="box" onSubmit={changePassword}>
              <h3><T bn="পাসওয়ার্ড বদলান" en="Change password" /></h3>
              <label><T bn="নতুন পাসওয়ার্ড" en="New password" /><PasswordInput name="password" minLength={6} required/></label>
              <label><T bn="আবার লিখুন" en="Repeat it" /><PasswordInput name="again" minLength={6} required/></label>
              <button><T bn="বদলান" en="Change" /></button>
            </form>
          </>
        )}
        {tab === "donate" && <DonateBox />}
        <p role="status">{msg}</p>
        </div>
      </div>
    </div>
  );
}
