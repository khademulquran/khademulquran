"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

const fields = [["full_name", "পূর্ণ নাম"], ["phone", "মোবাইল"], ["district", "জেলা"],
  ["address", "ঠিকানা"], ["profession", "পেশা"], ["education", "শিক্ষাগত যোগ্যতা"]];
const tabs = [["card", "পরিচয়পত্র"], ["profile", "প্রোফাইল"], ["ref", "রেফারেল"]];

export default function Dashboard() {
  const [p, setP] = useState(null);
  const [tab, setTab] = useState("card");
  const [count, setCount] = useState("…");
  const [msg, setMsg] = useState("লোড হচ্ছে...");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return window.location.replace("/login");
      const res = await supabase.from("profiles").select("*").eq("id", data.session.user.id).single();
      if (res.error) return setMsg("প্রোফাইল পাওয়া যায়নি: " + res.error.message);
      setP(res.data);
      setMsg("");
      const r = await supabase.rpc("my_referral_count");
      setCount(r.error ? "—" : r.data);
    })();
  }, []);

  async function save(e) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.target));
    setMsg("সেভ হচ্ছে...");
    const res = await supabase.from("profiles").update(values).eq("id", p.id).select().single();
    if (res.error) return setMsg("সেভ হয়নি: " + res.error.message);
    setP(res.data);
    setMsg("সেভ হয়েছে ✓");
  }
  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  if (!p) return <main><p>{msg}</p><button onClick={logout}>লগআউট</button></main>;
  const id = "KQ-" + String(p.member_no).padStart(4, "0");
  const link = `${window.location.origin}/register`;

  return (
    <main>
      <h2>স্বাগতম, {p.full_name}</h2>
      <div className="tabs">
        {tabs.map(([k, label]) => (
          <button key={k} className={tab === k ? "" : "off"} onClick={() => { setTab(k); setMsg(""); }}>{label}</button>
        ))}
      </div>

      {tab === "card" && (
        <>
          <div className="idcard">
            <div className="idhead"><img src="/logo.svg" alt="" width="40" height="40" /><strong>খাদেমুল কুরআন</strong></div>
            <h3>{p.full_name}</h3>
            <p>সদস্য আইডি: <strong>{id}</strong><br />মোবাইল: {p.phone}<br />জেলা: {p.district}<br />
              যোগদান: {new Date(p.created_at).toLocaleDateString("bn-BD")}</p>
            <small>গভঃ রেজিঃ নং CRA-31533</small>
          </div>
          <button onClick={() => window.print()}>প্রিন্ট / PDF সেভ</button>
        </>
      )}

      {tab === "profile" && (
        <form onSubmit={save}>
          {fields.map(([name, label]) => (
            <label key={name}>{label}<input name={name} defaultValue={p[name] || ""} required={name === "full_name" || name === "phone"} /></label>
          ))}
          <button>সেভ করুন</button>
        </form>
      )}

      {tab === "ref" && (
        <>
          <p>আপনার রেফারেল কোড: <strong>{id}</strong></p>
          <p>আপনার মাধ্যমে যুক্ত হয়েছেন: <strong>{count}</strong> জন</p>
          <button onClick={async () => {
            try {
              await navigator.clipboard.writeText(`খাদেমুল কুরআনে যুক্ত হোন: ${link}\nরেফারেল কোড: ${id}`);
              setMsg("কপি হয়েছে ✓");
            } catch { setMsg("কপি করা যায়নি, কোডটি হাতে লিখে নিন।"); }
          }}>আমন্ত্রণ কপি করুন</button>
        </>
      )}

      <p role="status">{msg}</p>
      <p><a href="/donate">অনুদান দিন</a></p>
      <button className="off" onClick={logout}>লগআউট</button>
    </main>
  );
}
