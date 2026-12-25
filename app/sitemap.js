
import { posts } from "../lib/posts";

const BASE_URL = "https://khademulquranbd.com";

export default function sitemap() {
  const staticPages = [
    {
      url: BASE_URL + "/",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: BASE_URL + "/about",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: BASE_URL + "/donate",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: BASE_URL + "/blog",
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const blogPages = posts.map((post) => ({
    url: BASE_URL + "/blog/" + encodeURIComponent(post.slug),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
