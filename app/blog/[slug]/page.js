import { posts } from "../../../lib/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post.title, description: post.body[0] };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return (
    <main>
      <small>{post.date}</small>
      <h2>{post.title}</h2>
      {post.body.map((line, i) => <p key={i}>{line}</p>)}
      <p><a href="/blog">← সব লেখা</a></p>
    </main>
  );
}
