import { site } from "../lib/site";
import { posts } from "../lib/posts";
import T from "../components/T";
import "./home.css";

const colors = ["c1", "c2", "c3", "c4"];
const icons = ["📚", "🩺", "💼", "🤲"];
const info = [
  ["কুরআন শিক্ষা, আধুনিক শিক্ষা ও দক্ষতা উন্নয়নের সুযোগ তৈরি করাই এ বিভাগের লক্ষ্য।", "We aim to create opportunities for Quran learning, modern education and skills."],
  ["স্বাস্থ্য পরামর্শ, সচেতনতা ও প্রয়োজনে চিকিৎসা সহায়তার পথ দেখানো আমাদের লক্ষ্য।", "We aim to offer health advice, awareness and guidance to medical help."],
  ["প্রশিক্ষণের মাধ্যমে দক্ষ করে সৎ পথে আয়ের সুযোগের সাথে যুক্ত করা আমাদের লক্ষ্য।", "We aim to train people and connect them with honest work."],
  ["অসহায়, এতিম ও প্রবীণ মানুষের পাশে দাঁড়ানো আমাদের অঙ্গীকার।", "We are committed to standing by orphans, the elderly and people in need."],
];

export default function Home() {
  return (
    <>
      <div className="hero">
        <p className="kicker"><T bn="কুরআনের খেদমতে, মানুষের পাশে" en="Serving the Quran, standing by people" /></p>
        <h1><T bn={site.motto} en="Peace in this world, salvation in the next" /></h1>
        <p><T bn="আপনার একটু সময়, দক্ষতা বা সহযোগিতা বদলে দিতে পারে একটি পরিবারের দিন।" en="A little of your time, skill or support can change a family’s day." /></p>
        <p className="cta">
          <a href="/register" className="btn"><T bn="সদস্য হোন" en="Become a member" /></a>
          <a href="/donate" className="btn alt"><T bn="অনুদান দিন" en="Donate" /></a>
        </p>
      </div>
      <section id="work">
        <h2><T bn="আমাদের কার্যক্রম" en="Our work" /></h2>
        <p><T bn="বিস্তারিত দেখতে কার্ডে চাপ দিন।" en="Tap a card for details." /></p>
        <div className="cards">
          {site.activities.map(([bn, en, d, de], i) => (
            <details key={en} className={colors[i % 4]} name="work">
              <summary>
                <span className="icon" aria-hidden="true">{icons[i % 4]}</span>
                <h3><T bn={bn} en={en} /></h3>
                <p><T bn={d} en={de} /></p>
              </summary>
              <div className="more">
                <p><T bn={info[i]?.[0]} en={info[i]?.[1]} /></p>
                <a href={`tel:${site.phones[0].replace("-", "")}`}>📞 <T bn="কল করে জানুন" en="Call to learn more" /></a>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section id="training">
        <h2><T bn="প্রশিক্ষণ" en="Training" /></h2>
        <div className="cards">
          {site.training.map(([bn, en, list, listEn], i) => (
            <details key={en} className={colors[(i + 1) % 4]} name="training">
              <summary>
                <span className="icon" aria-hidden="true">{["🕌", "❤️", "💻"][i % 3]}</span>
                <h3><T bn={bn} en={en} /></h3>
                <p>{list.length} <T bn="টি কোর্স" en={list.length > 1 ? "courses" : "course"} /></p>
              </summary>
              <div className="more">
                <ul>{list.map((c, j) => <li key={c}><T bn={c} en={listEn[j]} /></li>)}</ul>
                <p><T bn="ভর্তি, সময়সূচি ও ফি জানতে যোগাযোগ করুন।" en="Contact us about admission, schedule and fees." /></p>
                <a href={`tel:${site.phones[0].replace("-", "")}`}>📞 {site.phones[0]}</a>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(en)}`}>✉️ <T bn="ইমেইল করুন" en="Email us" /></a>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className="call">
        <h2><T bn="জানতে বা জানাতে কল করুন" en="Call us to ask or tell" /></h2>
        <p className="cta">
          {site.phones.map((n) => <a key={n} className="btn" href={`tel:${n.replace("-", "")}`}>📞 {n}</a>)}
        </p>
        <p><T bn="কলের সময়: রাত ৯টা – সকাল ৯টা। কল না পেলে মেসেজ করে রাখুন।" en="Call hours: 9 PM – 9 AM. If we miss you, please send a message." /></p>
        <p>✉️ <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </section>
      <section>
        <h2><T bn="সাম্প্রতিক লেখা" en="Latest posts" /></h2>
        <div className="grid">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug}><small>{p.date}</small><h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3></article>
          ))}
        </div>
      </section>
    </>
  );
}
