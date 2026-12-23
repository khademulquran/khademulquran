import "./globals.css";
import { site } from "../lib/site";

export const metadata = { title: `${site.name} | ${site.tagline}`, description: site.about };

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600&family=Tiro+Bangla&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
