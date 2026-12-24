import "./globals.css";
import { site } from "../lib/site";

export const metadata = {
  title: `${site.name} | ${site.motto}`,
  description: site.about,
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&display=swap" />
      </head>
      <body>
        <header className="bar">
          <a href="/" className="brand">
            <img src="/logo.svg" alt="" width="44" height="44" />
            <span><strong>{site.name}</strong><small>{site.english}</small></span>
          </a>
          <nav>
            <a href="/#about">পরিচিতি</a>
            <a href="/#work">কার্যক্রম</a>
            <a href="/blog">ব্লগ</a>
            <a href="/#contact">যোগাযোগ</a>
          </nav>
          <div className="actions">
            <a href="/login">লগইন</a>
            <a href="/register" className="btn">সদস্য হোন</a>
          </div>
        </header>
        {children}
        <footer id="contact">
          <div>
            <h3>{site.name}</h3>
            <p>{site.type}<br />গভঃ রেজিঃ নং {site.reg}</p>
          </div>
          <div>
            <h3>যোগাযোগ</h3>
            <p>{site.address}</p>
            {site.phone && <p>{site.phone}</p>}
            <p><a href={site.facebook}>ফেসবুক পেজ</a></p>
          </div>
          <div>
            <h3>লিংক</h3>
            <p><a href="/blog">ব্লগ</a><br /><a href="/register">সদস্য নিবন্ধন</a><br /><a href="/login">সদস্য লগইন</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
