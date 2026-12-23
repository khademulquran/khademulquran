import { site } from "../lib/site";

export default function Home() {
  return (
    <>
      <nav>
        <strong>{site.name}</strong>
        <a href="#about">পরিচিতি</a>
        <a href="#work">কার্যক্রম</a>
        <a href="#plans">পরিকল্পনা</a>
        <a href="#help">জরুরি নম্বর</a>
        <a href="#contact">যোগাযোগ</a>
      </nav>

      <header>
        <h1>{site.name}</h1>
        <p>{site.tagline}</p>
      </header>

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
        </section>
      </main>
    </>
  );
}
