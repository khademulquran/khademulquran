import "./globals.css";
import { site } from "../lib/site";

export const metadata = { title: `${site.name} | ${site.tagline}`, description: site.about };

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600&family=Tiro+Bangla&display=swap" />
      </head>
      <body>
        <div className="bar">
          <a href="/"><strong>{site.name}</strong></a>
          <a href="/#about">পরিচিতি</a>
          <a href="/#work">কার্যক্রম</a>
          <a href="/#contact">যোগাযোগ</a>
          <a href="/login">লগইন</a>
          <a href="/dashboard">ড্যাশবোর্ড</a>
        </div>
        {children}
        <footer>
          <p><strong>{site.name}</strong> — {site.tagline}</p>
          <p>{site.address} · {site.phone}</p>
          <p><a href={site.facebook}>ফেসবুক</a> · জরুরি সেবা <a href="tel:999">999</a></p>
        </footer>
      </body>
    </html>
  );
}
