"use client";
import { useRef, useState } from "react";
import T, { useLang } from "./T";
import Icon from "./Icon";
import { whatsapp } from "../lib/content";

// items: { key, icon, photo, bn, en, dbn, den }
export default function Programs({ items }) {
  const box = useRef(null);
  const [item, setItem] = useState(null);
  const en = useLang() === "en";

  function open(x) {
    setItem(x);
    box.current.showModal();
  }
  function apply(e) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const text = `আবেদন: ${item.bn}\nনাম: ${d.name}\nমোবাইল: ${d.phone}\nঠিকানা: ${d.address}`;
    window.location.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  }

  return (
    <>
      <div className="cards">
        {items.map((x) => (
          <article key={x.key} className="card">
            {x.photo !== undefined && (
              <div className="photo" style={x.photo ? { backgroundImage: `url(${x.photo})` } : undefined}>
                {!x.photo && <Icon name={x.icon} size={56} />}
              </div>
            )}
            <div className="body">
              <span className="ic"><Icon name={x.icon} /></span>
              <h3>{en ? x.en : x.bn}</h3>
              <p>{en ? x.den : x.dbn}</p>
              <button onClick={() => open(x)}><T bn="বিস্তারিত দেখুন" en="View details" /></button>
            </div>
          </article>
        ))}
      </div>

      <dialog ref={box} onClick={(e) => e.target === box.current && box.current.close()}>
        {item && (
          <div key={item.key}>
            <button className="close" aria-label="Close" onClick={() => box.current.close()}>✕</button>
            <h3>{en ? item.en : item.bn}</h3>
            <p>{en ? item.den : item.dbn}</p>
            <dl>
              <dt><T bn="মেয়াদ" en="Duration" /></dt><dd><T bn="যোগাযোগ করে জেনে নিন" en="Ask us" /></dd>
              <dt><T bn="যোগ্যতা" en="Eligibility" /></dt><dd><T bn="যোগাযোগ করে জেনে নিন" en="Ask us" /></dd>
              <dt><T bn="সময়সূচি" en="Schedule" /></dt><dd><T bn="যোগাযোগ করে জেনে নিন" en="Ask us" /></dd>
            </dl>
            <form onSubmit={apply}>
              <label><T bn="নাম" en="Name" /><input name="name" required /></label>
              <label><T bn="মোবাইল" en="Mobile" /><input name="phone" type="tel" required /></label>
              <label><T bn="ঠিকানা" en="Address" /><input name="address" required /></label>
              <button><T bn="আবেদন করুন (WhatsApp)" en="Apply now (WhatsApp)" /></button>
            </form>
          </div>
        )}
      </dialog>
    </>
  );
}
