"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import T from "./T";

export default function AuthLinks() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  if (user) return <a href="/dashboard" className="btn"><T bn="আমার ড্যাশবোর্ড" en="My dashboard" /></a>;
  return (
    <>
      <a href="/login"><T bn="লগইন" en="Log in" /></a>
      <a href="/register" className="btn"><T bn="সদস্য হোন" en="Join" /></a>
    </>
  );
}
