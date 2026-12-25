"use client";
import { useState } from "react";

export default function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <span style={{ position: "relative", display: "block" }}>
      <input {...props} type={show ? "text" : "password"} style={{ paddingRight: "3rem" }} />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"} aria-pressed={show}
        style={{ position: "absolute", right: 4, top: "50%", transform: "translateY(-50%)", background: "none", border: 0, padding: ".3rem .5rem", fontSize: "1.2rem", lineHeight: 1 }}>
        {show ? "🙈" : "👁️"}
      </button>
    </span>
  );
}
