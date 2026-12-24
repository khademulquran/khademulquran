import { site } from "../lib/site";
import { posts } from "../lib/posts";
import T from "../components/T";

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
        <div className="grid">
          {site.activities.map(([bn, en, d, de]) => (
            <article key={en}><h3><T bn={bn} en={en} /></h3><p><T bn={d} en={de} /></p></article>
          ))}
        </div>
      </section>
      <section id="training">
        <h2><T bn="প্রশিক্ষণ" en="Training" /></h2>
        <div className="grid">
          {site.training.map(([bn, en, list, listEn]) => (
            <article key={en}>
              <h3><T bn={bn} en={en} /></h3>
              <ul>{list.map((c, i) => <li key={c}><T bn={c} en={listEn[i]} /></li>)}</ul>
            </article>
          ))}
        </div>
        <p><T bn="ভর্তি ও সময়সূচি জানতে কল করুন।" en="Call us for admission and schedule." /> <a href={`tel:${site.phones[0].replace("-", "")}`}>{site.phones[0]}</a></p>
      </section>
      <section className="call">
        <h2><T bn="জানতে বা জানাতে কল করুন" en="Call us to ask or tell" /></h2>
        <p className="cta">
          {site.phones.map((n) => <a key={n} className="btn" href={`tel:${n.replace("-", "")}`}>📞 {n}</a>)}
        </p>
        <p><T bn="কলের সময়: রাত ৯টা – সকাল ৯টা। কল না পেলে মেসেজ করে রাখুন।" en="Call hours: 9 PM – 9 AM. If we miss you, please send a message." /></p>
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
