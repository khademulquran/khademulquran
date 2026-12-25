"use client";
import { useState } from "react";
import T from "./T";
import "./donate.css";

const wallet = "01758-681888";
const causes = [["🩺", "চিকিৎসা", "Treatment"], ["📚", "শিক্ষা", "Education"], ["🧓", "প্রবীণ সেবা", "Elderly care"], ["🍚", "খাদ্য ও বস্ত্র", "Food & clothing"]];
const wallets = [["bkash", "বিকাশ", "bKash"], ["nagad", "নগদ", "Nagad"], ["rocket", "রকেট", "Rocket"]];
const banks = [
  ["Premier Bank", "Barishal Branch", "KHADEMUL QURAN COMPLEX", "0011200000041"],
  ["Pubali Bank PLC", "Rajapur Branch, Jhalokathi", "KHADEMUL QURAN JUBO SONGSTHA O PATHAGAR", "1051101210661"],
];

export default function DonateBox() {
  const [copied, setCopied] = useState("");
  async function copy(key, text) {
    try { await navigator.clipboard.writeText(text.replace("-", "")); setCopied(key); } catch {}
  }
  const CopyButton = (k, text) => (
    <button onClick={() => copy(k, text)}>
      {copied === k ? <T bn="কপি হয়েছে ✓" en="Copied ✓" /> : <T bn="নম্বর কপি" en="Copy number" />}
    </button>
  );
  return (
    <div className="give">
      <div className="give-hero">
        <h1><T bn="আপনার দান, কারও মুখে হাসি" en="Your gift brings a smile" /></h1>
        <p><T bn="আপনার সহযোগিতা মানুষের শিক্ষা, চিকিৎসা ও প্রয়োজনে কাজে লাগবে।" en="Your support helps with education, treatment and urgent needs." /></p>
        <div className="causes">
          {causes.map(([i, bn, en]) => <span key={en}>{i} <T bn={bn} en={en} /></span>)}
        </div>
      </div>

      <h2><T bn="মোবাইল ব্যাংকিং" en="Mobile banking" /></h2>
      <div className="give-grid">
        {wallets.map(([k, bn, en]) => (
          <div key={k} className={`give-card ${k}`}>
            <strong><T bn={bn} en={en} /></strong>
            <b>{wallet}</b>
            {CopyButton(k, wallet)}
          </div>
        ))}
      </div>

      <h2><T bn="ব্যাংক ট্রান্সফার" en="Bank transfer" /></h2>
      <div className="give-grid">
        {banks.map(([bank, branch, name, no]) => (
          <div key={no} className="give-card bank" lang="en">
            <strong>🏦 {bank}</strong>
            <small>{branch}</small>
            <small>A/C Name: {name}</small>
            <b>{no}</b>
            {CopyButton(no, no)}
          </div>
        ))}
      </div>
      <p className="give-note">🧾 <T bn="টাকা পাঠানোর পর ট্রানজেকশন আইডি 01758-681888 নম্বরে মেসেজ করে রসিদ নিন।" en="After sending, message the transaction ID to 01758-681888 to get a receipt." /> ✉️ <a href="mailto:khademulquran18@gmail.com">khademulquran18@gmail.com</a></p>
    </div>
  );
}
