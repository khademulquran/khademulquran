import T from "../../components/T";
import { benefits, benefitNote } from "../../lib/benefits";
import "./about.css";

export const metadata = { title: "আমাদের সম্পর্কে", description: "খাদেমুল কুরআনের লক্ষ্য, উদ্দেশ্য, প্রতিষ্ঠাতা ও যুক্ত হওয়ার নিয়ম।" };

const team = [["🕌", "মুফতি", "Muftis"], ["📖", "আলেম", "Scholars"], ["📰", "সাংবাদিক", "Journalists"], ["⚖️", "আইনজীবী", "Lawyers"], ["🤝", "স্বেচ্ছাসেবী", "Volunteers"]];
const roles = [
  ["সহযোগী শুভাকাঙ্ক্ষী", "Well-wisher"], ["রেজিস্টার্ড সদস্য", "Registered member"],
  ["ইউনিয়ন প্রতিনিধি", "Union representative"], ["উপজেলা প্রতিনিধি", "Upazila representative"],
  ["জেলা প্রতিনিধি", "District representative"], ["বিভাগীয় প্রতিনিধি", "Divisional representative"],
  ["প্রবাসী প্রতিনিধি", "Overseas representative"], ["উপদেষ্টা", "Adviser"],
];

export default function About() {
  return (
    <div className="about">
      <div className="a-hero">
        <img src="/logo.svg" alt="" width="84" height="84" />
        <h1><T bn="আমাদের সম্পর্কে" en="About us" /></h1>
        <p><T bn="কুরআনের খেদমত, মানবতার সেবা" en="Serving the Quran, serving humanity" /></p>
        <span><T bn="গভঃ রেজিঃ নং" en="Govt. Reg. No." /> CRA-31533</span>
      </div>

      <section className="a-story">
        <h2><T bn="আমাদের গল্প" en="Our story" /></h2>
        <p><T bn="ডা. মোঃ তারিকুল ইসলাম মনে করেন, কুরআন পড়া, বোঝা ও সৎ নিয়তে কুরআনের খেদমত সমাজের বহু সমস্যার সমাধানে পথ দেখাতে পারে। সেই ভাবনা থেকেই তিনি ফ্রিতে কুরআন শেখানোর লক্ষ্যে খাদেমুল কুরআন প্রতিষ্ঠা করেন।" en="Dr. Md. Tarikul Islam believes that reading, understanding and sincerely serving the Quran can guide society through many of its problems. He founded Khademul Quran to teach the Quran free of charge." /></p>
      </section>

      <section className="a-two">
        <div className="goal">
          <b aria-hidden="true">🎯</b>
          <h3><T bn="আমাদের লক্ষ্য" en="Our goal" /></h3>
          <p><T bn="গ্রাম থেকে শহর ও বিশ্বের প্রতিটি মানুষের কাছে বিনামূল্যে কুরআন শিক্ষা পৌঁছে দেওয়া।" en="To bring free Quran education to people in villages, cities and around the world." /></p>
        </div>
        <div className="aim">
          <b aria-hidden="true">🌙</b>
          <h3><T bn="আমাদের উদ্দেশ্য" en="Our purpose" /></h3>
          <p><T bn="দুনিয়ায় শান্তি ও পরকালে মুক্তি।" en="Peace in this world and salvation in the next." /></p>
        </div>
      </section>

      <section>
        <h2><T bn="আমাদের সাথে যারা আছেন" en="Who is with us" /></h2>
        <div className="a-team">
          {team.map(([icon, bn, en]) => <div key={en}><b aria-hidden="true">{icon}</b><T bn={bn} en={en} /></div>)}
        </div>
      </section>

      <section id="benefits">
        <h2><T bn="সদস্য হিসেবে যা পাবেন" en="What members get" ar="ماذا يستفيد العضو" /></h2>
        <p className="center"><T bn="একটি সদস্যপদ, অসংখ্য কল্যাণের সম্ভাবনা।" en="One membership, many possibilities for good." ar="عضوية واحدة وأبواب خير كثيرة." /></p>
        <div className="a-benefits">
          {benefits.map(([bn, text, en, enText, ar, arText]) => (
            <div key={en}><h3><T bn={bn} en={en} ar={ar} /></h3><p><T bn={text} en={enText} ar={arText} /></p></div>
          ))}
        </div>
        <p className="center"><small><T bn={benefitNote} en="These are advice and help in finding opportunities, not a guarantee of treatment, jobs or money." ar="هذه مشورة ومساعدة في البحث عن الفرص، وليست ضمانًا للعلاج أو العمل أو المال." /></small></p>
      </section>

      <section>
        <h2><T bn="যেভাবে যুক্ত হবেন" en="How to join" /></h2>
        <p className="center"><T bn="গঠনতন্ত্র অনুযায়ী নামমাত্র ফি দিয়ে যুক্ত হওয়া যায়।" en="Join for a nominal fee under our constitution." /></p>
        <ol className="a-roles">{roles.map(([bn, en]) => <li key={en}><T bn={bn} en={en} /></li>)}</ol>
      </section>

      <section className="a-founder">
        <b aria-hidden="true">👤</b>
        <div>
          <small><T bn="প্রতিষ্ঠাতা" en="Founder" /></small>
          <h3><T bn="ডা. মোঃ তারিকুল ইসলাম" en="Dr. Md. Tarikul Islam" /></h3>
        </div>
      </section>

      <div className="a-cta">
        <h2><T bn="কুরআনের খেদমতে আমাদের সাথী হোন" en="Join us in serving the Quran" /></h2>
        <p>
          <a href="/register"><T bn="সদস্য হোন" en="Become a member" /></a>
          <a href="/donate"><T bn="অনুদান দিন" en="Donate" /></a>
        </p>
      </div>
    </div>
  );
}
