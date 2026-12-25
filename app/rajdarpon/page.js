import T from "../../components/T";
import "./rajdarpon.css";

export const metadata = { title: "রাজদর্পণ", description: "রাজদর্পণ: বহুমুখী সংবাদ ও বিজ্ঞাপন প্রতিষ্ঠান। জনকল্যাণের সারাক্ষণ।" };

const links = [
  ["Facebook", "https://www.facebook.com/rajdarpanbd", "fb"],
  ["YouTube", "https://youtube.com/@rajdarpon1998", "yt"],
  ["TikTok", "https://tiktok.com/@rajdarpon", "tt"],
];
const roles = [["রেজিস্টার্ড প্রতিনিধি", "Registered representative"], ["ইউনিয়ন / উপজেলা / জেলা প্রতিনিধি", "Union / upazila / district representative"],
  ["প্রবাসী প্রতিনিধি", "Overseas representative"], ["অফিসিয়াল স্টাফ", "Official staff"], ["উপদেষ্টা", "Adviser"]];

export default function Rajdarpon() {
  return (
    <div className="raj">
      <div className="raj-hero">
        <h1>রাজ<span>দ</span>র্পণ</h1>
        <p className="ribbon">জনকল্যাণের সারাক্ষণ</p>
        <p><T bn="বহুমুখী সংবাদ ও বিজ্ঞাপন প্রতিষ্ঠান" en="News and advertising organisation" /></p>
        <p><T bn="সত্যের দর্পণ, জনগণের কণ্ঠস্বর" en="A mirror of truth, the voice of the people" /></p>
        <p className="raj-links">{links.map(([name, url, c]) => <a key={c} className={c} href={url}>{name}</a>)}</p>
      </div>
      <div className="raj-body">
        <div>
          <h2><T bn="আমাদের লক্ষ্য" en="Our goal" /></h2>
          <p><T bn="গ্রাম থেকে শহর ও বিশ্বের খবর সংগ্রহ করে সত্য তথ্য সময়মতো মানুষের কাছে পৌঁছে দেওয়া।" en="To gather news from villages, cities and the world, and bring true information to people in time." /></p>
        </div>
        <div>
          <h2><T bn="যেভাবে যুক্ত হবেন" en="How to join" /></h2>
          <ul>{roles.map(([bn, en]) => <li key={en}><T bn={bn} en={en} /></li>)}</ul>
        </div>
      </div>
      <div className="raj-foot">
        <strong>রাজদর্পণ</strong>
        <p><T bn="প্রতিষ্ঠাতা: ডা. মোঃ তারিকুল ইসলাম" en="Founder: Dr. Md. Tarikul Islam" /></p>
        <p className="raj-links">{links.map(([name, url, c]) => <a key={c} className={c} href={url}>{name}</a>)}</p>
        <p><a href="mailto:khademulquran18@gmail.com">✉️ khademulquran18@gmail.com</a> · <a href="tel:01758681888">📞 01758-681888</a></p>
        <p><a href="/">← <T bn="খাদেমুল কুরআন" en="Khademul Quran" /></a></p>
      </div>
    </div>
  );
}
