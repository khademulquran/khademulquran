export const metadata = { title: "ব্লগ", description: "খাদেমুল কুরআনের লেখা ও কার্যক্রমের খবর।" };

import { posts } from "../../lib/posts";

export default function Blog() {
  return (
    <section>
      <h2>ব্লগ</h2>
      <div className="grid">
        {posts.map((p) => (
          <article key={p.slug}>
            <small>{p.date}</small>
            <h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3>
            <p>{p.body[0]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
