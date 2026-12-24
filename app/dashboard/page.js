"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Dashboard() {
  const [p, setP] = useState(null);
  const [msg, setMsg] = useState("লোড হচ্ছে...");
  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return window.location.replace("/login");
      const res = await supabase.from("profiles").select("*").eq("id", data.session.user.id).single();
      if (res.error) setMsg("প্রোফাইল পাওয়া যায়নি: " + res.error.message);
      else setP(res.data);
    })();
  }, []);
  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }
  if (!p) return <main><p>{msg}</p><button onClick={logout}>লগআউট</button></main>;
  const id = "KQ-" + String(p.member_no).padStart(4, "0");
  return (
    <main>
      <h2>স্বাগতম, {p.full_name}</h2>
      <dl>
        {[["সদস্য আইডি ও রেফারেল কোড", id], ["মোবাইল", p.phone], ["জেলা", p.district]].map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <button onClick={logout}>লগআউট</button>
    </main>
  );
}
