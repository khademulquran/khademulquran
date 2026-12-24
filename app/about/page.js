import T from "../../components/T";

export default function About() {
  return (
    <main>
      <h2><T bn="আমাদের সম্পর্কে" en="About us" /></h2>
      <p><T bn="খাদেমুল কুরআন একটি স্বেচ্ছাসেবী প্রতিষ্ঠান। শিক্ষা, স্বাস্থ্য, কর্মসংস্থান ও মানবিক সেবার মাধ্যমে মানুষের পাশে থাকাই আমাদের লক্ষ্য।" en="Khademul Quran is a voluntary organisation. We aim to stand by people through education, health, employment and humanitarian service." /></p>
      <dl>
        <div><dt><T bn="মূলমন্ত্র" en="Motto" /></dt><dd><T bn="দুনিয়ায় শান্তি, পরকালে মুক্তি" en="Peace in this world, salvation in the next" /></dd></div>
        <div><dt><T bn="প্রতিষ্ঠাতা" en="Founder" /></dt><dd><T bn="ডা. মোঃ তারিকুল ইসলাম" en="Dr. Md. Tarikul Islam" /></dd></div>
        <div><dt><T bn="গভঃ রেজিঃ নং" en="Govt. Reg. No." /></dt><dd>CRA-31533</dd></div>
      </dl>
    </main>
  );
}
