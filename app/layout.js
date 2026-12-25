import "./globals.css";
import { site } from "../lib/site";
import T from "../components/T";
import AuthLinks from "../components/AuthLinks";
import {
  LangButton,
  ShareButton,
  Menu,
} from "../components/Tools";

export const metadata = {
  metadataBase: new URL("https://khademulquranbd.com"),
  title: { default: `${site.name} | ${site.motto}`, template: `%s | ${site.name}` },
  openGraph: { siteName: site.name, locale: "bn_BD", type: "website", title: `${site.name} | ${site.motto}`, description: site.about },
  description: site.about,
  icons: {
    icon: "/logo.svg",
  },
  verification: {
    google: "QPO9fi2IMf2-sgRbeUut5-ICZJ9HJmUFvWt2PSrf3bA",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&display=swap"
        />
      </head>

      <body>
        <header className="bar">
          <a href="/" className="brand">
            <img
              src="/logo.svg"
              alt=""
              width="44"
              height="44"
            />

            <span>
              <strong>{site.name}</strong>
              <small>{site.english}</small>
            </span>
          </a>

          <Menu>
            <nav>
              <a href="/about">
                <T bn="আমাদের সম্পর্কে" en="About us" />
              </a>

              <a href="/#work">
                <T bn="কার্যক্রম" en="Our work" />
              </a>

              <a href="/#training">
                <T bn="প্রশিক্ষণ" en="Training" />
              </a>

              <a href="/blog">
                <T bn="ব্লগ" en="Blog" />
              </a>

              <a href={site.news}>
                <T bn="রাজদর্পণ" en="Rajdarpon News" />
              </a>

              <a href="/donate">
                <T bn="অনুদান" en="Donate" />
              </a>
            </nav>

            <div className="actions">
              <LangButton />
              <AuthLinks />
            </div>
          </Menu>
        </header>

        {children}

        <div className="social">
          <h3>
            <T
              bn="আমাদের সাথে থাকুন"
              en="Follow us"
            />
          </h3>

          <p className="cta">
            <a className="btn" href={site.facebook}>
              Facebook
            </a>

            <a className="btn" href={site.youtube}>
              YouTube
            </a>

            <a className="btn" href={site.tiktok}>
              TikTok
            </a>
          </p>
        </div>

        <footer>
          <div>
            <h3>{site.name}</h3>

            <p>
              <T
                bn="গভঃ রেজিঃ নং"
                en="Govt. Reg. No."
              />{" "}
              {site.reg}
            </p>

            <ShareButton />
          </div>

          <div>
            <h3>
              <T
                bn="যোগাযোগ"
                en="Contact"
              />
            </h3>

            <p>
              <T
                bn="৫১ এ, রিসোর্সফুল পল্টন সিটি, ঢাকা-১০০০"
                en="51/A, Resourceful Paltan City, Dhaka-1000"
              />
            </p>

            {site.phones.map((n) => (
              <p key={n}>
                <a href={"tel:" + String(n).replace("-", "")}>
                  {n}
                </a>
              </p>
            ))}
          </div>

          <div>
            <h3>
              <T
                bn="লিংক"
                en="Links"
              />
            </h3>

            <p>
              <a href="/about">
                <T
                  bn="আমাদের সম্পর্কে"
                  en="About us"
                />
              </a>
            </p>

            <p>
              <a href="/donate">
                <T
                  bn="অনুদান"
                  en="Donate"
                />
              </a>
            </p>

            <p>
              <a href={site.news}>
                <T
                  bn="রাজদর্পণ"
                  en="Rajdarpon News"
                />
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
