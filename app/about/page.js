export const metadata = { title: "আমাদের সম্পর্কে", description: "খাদেমুল কুরআনের লক্ষ্য, উদ্দেশ্য, প্রতিষ্ঠাতা ও যুক্ত হওয়ার নিয়ম।" };

import T from "../../components/T";

const roles = [
  ["সহযোগী শুভাকাঙ্ক্ষী", "Well-wisher"], ["রেজিস্টার্ড সদস্য", "Registered member"],
  ["ইউনিয়ন প্রতিনিধি", "Union representative"], ["উপজেলা প্রতিনিধি", "Upazila representative"],
  ["জেলা প্রতিনিধি", "District representative"], ["বিভাগীয় প্রতিনিধি", "Divisional representative"],
  ["প্রবাসী প্রতিনিধি", "Overseas representative"], ["উপদেষ্টা", "Adviser"],
];

export default function About() {
  return (
    <main>
      <h2><T bn="আমাদের সম্পর্কে" en="About us" /></h2>
      <p><strong><T bn="কুরআনের খেদমত, মানবতার সেবা" en="Serving the Quran, serving humanity" /></strong></p>
      <p><T bn="ডা. মোঃ তারিকুল ইসলাম মনে করেন, কুরআন পড়া, বোঝা ও সৎ নিয়তে কুরআনের খেদমত সমাজের বহু সমস্যার সমাধানে পথ দেখাতে পারে। সেই ভাবনা থেকেই তিনি ফ্রিতে কুরআন শেখানোর লক্ষ্যে খাদেমুল কুরআন প্রতিষ্ঠা করেন।" en="Dr. Md. Tarikul Islam believes that reading, understanding and sincerely serving the Quran can guide society through many of its problems. He founded Khademul Quran to teach the Quran free of charge." /></p>

      <h3><T bn="লক্ষ্য" en="Our goal" /></h3>
      <p><T bn="গ্রাম থেকে শহর ও বিশ্বের প্রতিটি মানুষের কাছে বিনামূল্যে কুরআন শিক্ষা পৌঁছে দেওয়া।" en="To bring free Quran education to people in villages, cities and around the world." /></p>
      <h3><T bn="উদ্দেশ্য" en="Our purpose" /></h3>
      <p><T bn="দুনিয়ায় শান্তি ও পরকালে মুক্তি।" en="Peace in this world and salvation in the next." /></p>

      <h3><T bn="আমাদের সাথে যারা আছেন" en="Who is with us" /></h3>
      <p><T bn="মুফতি, আলেম, সাংবাদিক, আইনজীবী ও সচেতন সৎ স্বেচ্ছাসেবী।" en="Muftis, scholars, journalists, lawyers and committed volunteers." /></p>

      <h3><T bn="যেভাবে যুক্ত হবেন" en="How to join" /></h3>
      <p><T bn="গঠনতন্ত্র অনুযায়ী নামমাত্র ফি দিয়ে যুক্ত হওয়া যায়:" en="Join for a nominal fee under our constitution:" /></p>
      <ul>{roles.map(([bn, en]) => <li key={en}><T bn={bn} en={en} /></li>)}</ul>
      <p><a href="/register" className="btn"><T bn="সদস্য হোন" en="Become a member" /></a></p>

      <dl>
        <div><dt><T bn="প্রতিষ্ঠাতা" en="Founder" /></dt><dd><T bn="ডা. মোঃ তারিকুল ইসলাম" en="Dr. Md. Tarikul Islam" /></dd></div>
        <div><dt><T bn="গভঃ রেজিঃ নং" en="Govt. Reg. No." /></dt><dd>CRA-31533</dd></div>
      </dl>
    </main>
  );
}
