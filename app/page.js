import { site } from "../lib/site";

export default function Home() {
  return (
    <>
      <div id="top" className="portal">
        <header>
          <h1>📖 {site.name}</h1>
          <p>শিক্ষা • স্বাস্থ্য • কর্মসংস্থান • মানবিক সেবা</p>
          <p className="tagline">{site.tagline}</p>
          <p className="cta"><a href="/register">সদস্য হোন</a> <a href="/login">লগইন</a></p>
        </header>
        <nav>
          {site.menu.map(([icon, label, href]) => (
            <a key={label} href={href}>
              <span aria-hidden="true">{icon}</span> {label}
            </a>
          ))}
        </nav>
      </div>

      <main>
        <section id="about">
          <h2>আমাদের সম্পর্কে</h2>
          <p>{site.about}</p>
        </section>

        <section id="work">
          <h2>আমাদের কার্যক্রম</h2>
          <dl>
            {site.activities.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="plans">
          <h2>ভবিষ্যৎ পরিকল্পনা</h2>
          <ul>{site.plans.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>

        <section id="soon">
          <h2>শীঘ্রই আসছে</h2>
          <p>সদস্য সেবা, চাকরি, মানবিক সহায়তা, ডোনেশন ও হিসাবের পেজ তৈরি হচ্ছে।</p>
        </section>

        <section id="help">
          <h2>সরকারি জরুরি নম্বর</h2>
          <ul>
            {site.helplines.map(([number, label]) => (
              <li key={number}><a href={`tel:${number}`}>{number}</a> {label}</li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <h2>যোগাযোগ</h2>
          <p>{site.address}</p>
          <p>{site.phone}</p>
          <p><a href={site.facebook}>আমাদের ফেসবুক পেজ</a></p>
        </section>
      </main>
    </>
  );
}
