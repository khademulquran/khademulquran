"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import PasswordInput from "../../components/PasswordInput";
import "../dashboard/dashboard.css";
import "./admin.css";

const labels = { pending: "অপেক্ষমাণ", approved: "অনুমোদিত", rejected: "বাতিল" };
const actions = { approved: "✓ অনুমোদন", rejected: "✕ বাতিল", pending: "⏳ অপেক্ষায়" };
const tabs = [["home", "📊 ওভারভিউ"], ["members", "👥 সদস্য"], ["notices", "📢 নোটিশ"], ["settings", "⚙️ সেটিংস"]];
const kq = (m) => "KQ-" + String(m.member_no).padStart(4, "0");

export default function Admin() {
  const [state, setState] = useState("loading");
  const [members, setMembers] = useState([]);
  const [notices, setNotices] = useState([]);
  const [tab, setTab] = useState("home");
  const [picked, setPicked] = useState([]);
  const [view, setView] = useState(null);
  const [dark, setDark] = useState(false);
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

  const go = (t, f) => { setTab(t); setOpen(false); setMsg(""); if (f) setFilter(f); };
  async function setStatus(ids, status) {
    if (status === "rejected" && !window.confirm(`${ids.length} জনের আবেদন বাতিল করবেন?`)) return;
    const results = await Promise.all(ids.map((member) => supabase.rpc("admin_set_status", { member, new_status: status })));
    const failed = results.filter((r) => r.error).length;
    setMsg(failed ? `${failed} টি হয়নি` : "সম্পন্ন ✓");
    setPicked([]);
    setView(null);
    load();
  }
  function exportCsv(rows) {
    const keys = ["full_name", "phone", "district", "address", "profession", "education", "referred_by", "status"];
    const cell = (v) => { const t = String(v ?? ""); return `"${(/^[=+\-@]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };
    const lines = [["id", ...keys].join(","), ...rows.map((m) => [kq(m), ...keys.map((k) => m[k])].map(cell).join(","))];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + lines.join("\n")], { type: "text/csv" }));
    a.download = "members.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  async function changePassword(e) {
    e.preventDefault();
    const form = e.target;
    const { error } = await supabase.auth.updateUser({ password: new FormData(form).get("password") });
    if (!error) form.reset();
    setMsg(error ? "বদলানো যায়নি: " + error.message : "পাসওয়ার্ড বদলেছে ✓");
  }

  if (state !== "ok") return (
    <main className="kq-load">
      <h2>অ্যাডমিন প্যানেল</h2>
      {state === "loading" && <p>লোড হচ্ছে...</p>}
      {state === "login" && (
        <form onSubmit={login}>
          <label>ইমেইল<input name="email" type="email" required /></label>
          <label>পাসওয়ার্ড<PasswordInput name="password" required/></label>
          <button>অ্যাডমিন লগইন</button>
        </form>
      )}
      {state === "denied" && <><p>এই অ্যাকাউন্টের অ্যাডমিন অনুমতি নেই।</p><button onClick={logout}>লগআউট</button></>}
      <p role="status">{msg}</p>
    </main>
  );

  const count = (x) => members.filter((m) => m.status === x).length;
  const shown = members.filter((m) => (filter === "all" || m.status === filter) &&
    `${m.full_name} ${m.phone} ${m.district} ${kq(m)}`.toLowerCase().includes(q.toLowerCase()));
  const months = [5, 4, 3, 2, 1, 0].map((back) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - back);
    const total = members.filter((m) => {
      const c = new Date(m.created_at);
      return c.getMonth() === d.getMonth() && c.getFullYear() === d.getFullYear();
    }).length;
    return { label: d.toLocaleDateString("bn-BD", { month: "short" }), total };
  });
  const max = Math.max(1, ...months.map((x) => x.total));
  const districts = Object.entries(members.reduce((all, m) => {
    const k = (m.district || "অজানা").trim();
    all[k] = (all[k] || 0) + 1;
    return all;
  }, {})).sort((x, y) => y[1] - x[1]).slice(0, 6);
  const total = members.length || 1;
  const a1 = (count("approved") / total) * 100;
  const a2 = a1 + (count("pending") / total) * 100;
  const cards = [["s1", "মোট সদস্য", members.length, "all"], ["s4", "অপেক্ষমাণ", count("pending"), "pending"],
    ["s2", "অনুমোদিত", count("approved"), "approved"], ["s3", "বাতিল", count("rejected"), "rejected"]];

  return (
    <div className={`kq adm ${dark ? "dark" : ""} ${open ? "open" : ""}`}>
      <aside>
        <a className="logo" href="/"><img src="/logo.svg" alt="" width="36" height="36" /> অ্যাডমিন</a>
        {tabs.map(([k, label]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => go(k)}>{label}</button>)}
        <button onClick={logout}>🚪 লগআউট</button>
      </aside>
      <div className="main">
        <header className="top">
          <button className="burger2" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
          <strong>{tabs.find((t) => t[0] === tab)[1]}</strong>
          <span className="grow" />
          <button className="small" onClick={load}>🔄 রিফ্রেশ</button>
          <button className="small" onClick={() => setDark(!dark)}>{dark ? "☀️" : "🌙"}</button>
          <span className="avatar">অ</span>
        </header>
        <div className="panel">
          <p role="status">{msg}</p>

          {tab === "home" && (
            <>
              <div className="stats">
                {cards.map(([c, label, n, f]) => <button key={f} className={c} onClick={() => go("members", f)}><b>{n}</b>{label}</button>)}
              </div>
              <div className="charts">
                <div className="box">
                  <h3>মাসভিত্তিক নিবন্ধন</h3>
                  <div className="chart">
                    {months.map((x) => <div key={x.label}><b>{x.total}</b><i style={{ height: `${(x.total / max) * 100}%` }} /><small>{x.label}</small></div>)}
                  </div>
                </div>
                <div className="box">
                  <h3>সদস্যের অবস্থা</h3>
                  <div className="donut" style={{ background: members.length ? `conic-gradient(#1aa67c 0 ${a1}%, #c8901c 0 ${a2}%, #9b55d9 0)` : "var(--line)" }}><span>{members.length}</span></div>
                  <p className="legend">🟢 অনুমোদিত 🟡 অপেক্ষমাণ 🟣 বাতিল</p>
                </div>
                <div className="box">
                  <h3>জেলাভিত্তিক সদস্য</h3>
                  {districts.map(([name, n]) => (
                    <div className="hbar" key={name}><span>{name}</span><i><em style={{ width: `${(n / total) * 100}%` }} /></i><b>{n}</b></div>
                  ))}
                </div>
              </div>
              <div className="box">
                <h3>দ্রুত কাজ</h3>
                <div className="row">
                  <button onClick={() => go("members", "pending")}>অপেক্ষমাণ দেখুন</button>
                  <button onClick={() => go("notices")}>নোটিশ লিখুন</button>
                  <button onClick={() => exportCsv(members)}>⬇ সব সদস্য (Excel/CSV)</button>
                  <button onClick={() => window.print()}>🖨 রিপোর্ট প্রিন্ট</button>
                </div>
              </div>
            </>
          )}

          {tab === "members" && (
            <div className="box">
              <div className="row">
                <input placeholder="🔍 নাম, মোবাইল, জেলা বা আইডি" value={q} onChange={(e) => setQ(e.target.value)} />
                <button onClick={() => exportCsv(shown)}>⬇ CSV</button>
              </div>
              <div className="row">
                {[["all", "সব"], ...Object.entries(labels)].map(([k, v]) => (
                  <button key={k} className={filter === k ? "" : "small"} onClick={() => { setFilter(k); setPicked([]); }}>{v}</button>
                ))}
              </div>
              {picked.length > 0 && (
                <div className="row">
                  <strong>{picked.length} জন নির্বাচিত</strong>
                  {Object.entries(actions).map(([k, v]) => <button key={k} onClick={() => setStatus(picked, k)}>{v}</button>)}
                </div>
              )}
              <div className="scroll">
                <table>
                  <thead>
                    <tr>
                      <th><input type="checkbox" aria-label="সব নির্বাচন" checked={shown.length > 0 && shown.every((m) => picked.includes(m.id))}
                        onChange={(e) => setPicked(e.target.checked ? shown.map((m) => m.id) : [])} /></th>
                      <th>সদস্য</th><th>জেলা</th><th>অবস্থা</th><th>কাজ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((m) => (
                      <tr key={m.id}>
                        <td><input type="checkbox" aria-label={m.full_name} checked={picked.includes(m.id)}
                          onChange={() => setPicked(picked.includes(m.id) ? picked.filter((i) => i !== m.id) : [...picked, m.id])} /></td>
                        <td><strong>{m.full_name}</strong><br /><small>{kq(m)} · {m.phone}</small></td>
                        <td>{m.district}</td>
                        <td><span className={`badge ${m.status}`}>{labels[m.status]}</span></td>
                        <td>
                          <button className="small" onClick={() => setView(m)}>👁 দেখুন</button>
                          {m.status !== "approved" && <button className="small" onClick={() => setStatus([m.id], "approved")}>✓ অনুমোদন</button>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {shown.length === 0 && <p>কোনো সদস্য পাওয়া যায়নি।</p>}
              </div>
            </div>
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

          {tab === "settings" && (
            <form className="box" onSubmit={changePassword}>
              <h3>পাসওয়ার্ড বদলান</h3>
              <label>নতুন পাসওয়ার্ড<PasswordInput name="password" minLength={10} required/></label>
              <button>বদলান</button>
            </form>
          )}
        </div>
      </div>

      {view && (
        <div className="modal" onClick={() => setView(null)}>
          <div className="box" onClick={(e) => e.stopPropagation()}>
            <h3>{view.full_name} <span className={`badge ${view.status}`}>{labels[view.status]}</span></h3>
            <dl>
              {[["আইডি", kq(view)], ["মোবাইল", view.phone], ["জেলা", view.district], ["ঠিকানা", view.address], ["পেশা", view.profession],
                ["শিক্ষা", view.education], ["রেফার করেছেন", view.referred_by], ["যোগদান", new Date(view.created_at).toLocaleDateString("bn-BD")]].map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v || "—"}</dd></div>
              ))}
            </dl>
            <div className="row">
              <a className="btn" href={`tel:${view.phone}`}>📞 কল</a>
              <a className="btn" href={`https://wa.me/88${String(view.phone).replace(/\D/g, "").replace(/^88/, "")}`}>WhatsApp</a>
              {Object.entries(actions).filter(([k]) => k !== view.status).map(([k, v]) => <button key={k} onClick={() => setStatus([view.id], k)}>{v}</button>)}
              <button className="small" onClick={() => setView(null)}>বন্ধ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
