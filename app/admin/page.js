"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import "../dashboard/dashboard.css";

const labels = { pending: "অপেক্ষমাণ", approved: "অনুমোদিত", rejected: "বাতিল" };

export default function Admin() {
  const [state, setState] = useState("loading");
  const [members, setMembers] = useState([]);
  const [notices, setNotices] = useState([]);
  const [tab, setTab] = useState("members");
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return setState("login");
    const admin = await supabase.rpc("is_admin");
    if (!admin.data) return setState("denied");
    const m = await supabase.from("profiles").select("*").order("member_no", { ascending: false });
    const n = await supabase.from("notices").select("*").order("id", { ascending: false });
    if (m.error) setMsg(m.error.message);
    setMembers(m.data || []);
    setNotices(n.data || []);
    setState("ok");
  }
  useEffect(() => { load(); }, []);

  async function login(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));
    if (error) return setMsg("লগইন হয়নি: " + error.message);
    setMsg("");
    load();
  }
  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/admin";
  }
  async function act(request) {
    const { error } = await request;
    setMsg(error ? "হয়নি: " + error.message : "সম্পন্ন ✓");
    load();
  }

  if (state !== "ok") return (
    <main className="kq-load">
      <h2>অ্যাডমিন প্যানেল</h2>
      {state === "loading" && <p>লোড হচ্ছে...</p>}
      {state === "login" && (
        <form onSubmit={login}>
          <label>ইমেইল<input name="email" type="email" required /></label>
          <label>পাসওয়ার্ড<input name="password" type="password" required /></label>
          <button>অ্যাডমিন লগইন</button>
        </form>
      )}
      {state === "denied" && <><p>এই অ্যাকাউন্টের অ্যাডমিন অনুমতি নেই।</p><button onClick={logout}>লগআউট</button></>}
      <p role="status">{msg}</p>
    </main>
  );

  const count = (s) => members.filter((m) => m.status === s).length;
  const shown = members.filter((m) => (filter === "all" || m.status === filter) &&
    `${m.full_name} ${m.phone} ${m.district} KQ-${String(m.member_no).padStart(4, "0")}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className={open ? "kq open" : "kq"}>
      <aside>
        <a className="logo" href="/"><img src="/logo.svg" alt="" width="36" height="36" /> অ্যাডমিন</a>
        <button className={tab === "members" ? "on" : ""} onClick={() => { setTab("members"); setOpen(false); }}>👥 সদস্য</button>
        <button className={tab === "notices" ? "on" : ""} onClick={() => { setTab("notices"); setOpen(false); }}>📢 নোটিশ</button>
        <button onClick={logout}>🚪 লগআউট</button>
      </aside>
      <div className="main">
        <header className="top">
          <button className="burger2" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
          <strong>খাদেমুল কুরআন</strong>
        </header>
        <div className="panel">
          <p role="status">{msg}</p>
          {tab === "members" && (
            <>
              <div className="stats">
                <div className="s1"><b>{members.length}</b>মোট সদস্য</div>
                <div className="s4"><b>{count("pending")}</b>অপেক্ষমাণ</div>
                <div className="s2"><b>{count("approved")}</b>অনুমোদিত</div>
                <div className="s3"><b>{count("rejected")}</b>বাতিল</div>
              </div>
              <div className="box">
                <div className="row">
                  <input placeholder="নাম, মোবাইল, জেলা বা আইডি" value={q} onChange={(e) => setQ(e.target.value)} />
                  <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">সব</option>
                    {Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </div>
                <div className="scroll">
                  <table>
                    <thead><tr><th>আইডি</th><th>নাম</th><th>মোবাইল</th><th>জেলা</th><th>রেফার</th><th>অবস্থা</th><th>কাজ</th></tr></thead>
                    <tbody>
                      {shown.map((m) => (
                        <tr key={m.id}>
                          <td>KQ-{String(m.member_no).padStart(4, "0")}</td><td>{m.full_name}</td>
                          <td><a href={`tel:${m.phone}`}>{m.phone}</a></td><td>{m.district}</td><td>{m.referred_by || "—"}</td>
                          <td>{labels[m.status]}</td>
                          <td>
                            {["approved", "rejected"].filter((s) => s !== m.status).map((s) => (
                              <button key={s} className="small" onClick={() => act(supabase.rpc("admin_set_status", { member: m.id, new_status: s }))}>
                                {s === "approved" ? "অনুমোদন" : "বাতিল"}
                              </button>
                            ))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
          {tab === "notices" && (
            <>
              <form className="box" onSubmit={(e) => {
                e.preventDefault();
                const body = new FormData(e.target).get("body");
                e.target.reset();
                act(supabase.from("notices").insert({ body }));
              }}>
                <label>নতুন নোটিশ<input name="body" required maxLength={500} /></label>
                <button>প্রকাশ করুন</button>
              </form>
              {notices.map((n) => (
                <div className="box" key={n.id}>
                  <p>{n.body}</p>
                  <button className="small" onClick={() => { if (window.confirm("নোটিশটি মুছবেন?")) act(supabase.from("notices").delete().eq("id", n.id)); }}>মুছুন</button>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
