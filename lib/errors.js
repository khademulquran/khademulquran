export function bnError(error) {
  const m = error.message.toLowerCase();
  if (m.includes("invalid login")) return "ইমেইল বা পাসওয়ার্ড সঠিক নয়।";
  if (m.includes("already registered")) return "এই ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে।";
  if (m.includes("rate limit") || m.includes("too many")) return "অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার করুন।";
  if (m.includes("password")) return "পাসওয়ার্ডটি গ্রহণযোগ্য নয়। আরও শক্ত পাসওয়ার্ড দিন।";
  return "সমস্যা হয়েছে: " + error.message;
}
