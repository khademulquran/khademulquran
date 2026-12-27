import T from "../components/T";

export function bnError(error) {
  const m = error.message.toLowerCase();
  if (m.includes("invalid login")) return <T bn="ইমেইল বা পাসওয়ার্ড সঠিক নয়।" en="Wrong email or password." ar="البريد أو كلمة المرور غير صحيحة." />;
  if (m.includes("already registered")) return <T bn="এই ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে।" en="This email already has an account." ar="يوجد حساب بهذا البريد." />;
  if (m.includes("rate limit") || m.includes("too many")) return <T bn="অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পর আবার করুন।" en="Too many tries. Please wait a while." ar="محاولات كثيرة. انتظر قليلًا." />;
  if (m.includes("password")) return <T bn="পাসওয়ার্ডটি গ্রহণযোগ্য নয়। আরও শক্ত পাসওয়ার্ড দিন।" en="Password not accepted. Use a stronger one." ar="كلمة المرور غير مقبولة. اختر أقوى." />;
  return <><T bn="সমস্যা হয়েছে: " en="Something went wrong: " ar="حدث خطأ: " />{error.message}</>;
}
