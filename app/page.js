import { site } from "../lib/site";
import { posts } from "../lib/posts";

export default function Home() {
  return (
    <>
      <div className="hero">
        <p className="kicker">{site.type}</p>
        <h1>{site.motto}</h1>
        <p>{site.about}</p>
        <p className="cta">
          <a href="/register" className="btn">সদস্য হোন</a>
          <a href="#work" className="btn alt">আমাদের কার্যক্রম</a>
        </p>
      </div>
      <section id="work">
        <h2>আমাদের কার্যক্রম</h2>
        <div className="grid">
          {site.activities.map(([t, d]) => (
            <article key={t}><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>
      <section id="about">
        <h2>আমাদের সম্পর্কে</h2>
        <p>{site.name} একটি {site.type}। প্রতিষ্ঠাতা: {site.founder}। গভঃ রেজিঃ নং {site.reg}।</p>
      </section>
      <section>
        <h2>সাম্প্রতিক লেখা</h2>
        <div className="grid">
          {posts.slice(0, 3).map((p) => (
            <article key={p.slug}>
              <small>{p.date}</small>
              <h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
