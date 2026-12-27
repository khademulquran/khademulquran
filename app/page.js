import { site } from "../lib/site";
import { posts } from "../lib/posts";
import { stats, workPhotos, callHours } from "../lib/content";
import T from "../components/T";
import Icon from "../components/Icon";
import Programs from "../components/Programs";
import DonateBox from "../components/DonateBox";
import "./home.css";

const icons = ["book", "heart", "work", "users"];
const courseIcons = ["book", "heart", "code"];

export default function Home() {
  const work = site.activities.map(([bn, en, dbn, den], i) => ({ key: en, bn, en, dbn, den, icon: icons[i % 4], photo: workPhotos[i] || "" }));
  const courses = site.training.flatMap(([gbn, gen, list, listEn], i) =>
    list.map((bn, j) => ({ key: listEn[j], bn, en: listEn[j], dbn: gbn, den: gen, icon: courseIcons[i % 3] })));

  return (
    <>
      <div className="hero">
        <p className="badge"><Icon name="check" size={20} /> <T bn="গভঃ রেজিঃ নং" en="Govt. Reg. No." />: {site.reg}</p>
        <h1><T bn="কুরআনের খেদমতে, মানুষের পাশে" en="Serving the Quran, standing by people" /></h1>
        <p className="motto"><T bn={site.motto} en="Peace in this world, salvation in the next" /></p>
        <p className="cta">
          <a href="/donate" className="btn gold"><T bn="অনুদান দিন" en="Donate" /></a>
          <a href="/register" className="btn alt"><T bn="সদস্য হোন" en="Become a member" /></a>
        </p>
      </div>

      <section className="impact">
        <h2><T bn="আমাদের অর্জন" en="Our impact" /></h2>
        <div className="stats4">
          {stats.map(([icon, n, bn, en], i) => (
            <a key={en} className={`s${i}`} href={["#training", "#training", "#donate", "/register"][i % 4]}>
              <span><Icon name={icon} size={32} /></span><b>{n}</b><T bn={bn} en={en} />
            </a>
          ))}
        </div>
      </section>

      <section id="work">
        <h2><T bn="আমাদের কার্যক্রম" en="Our work" /></h2>
        <Programs items={work} />
      </section>

      <section id="training">
        <h2><T bn="প্রশিক্ষণ" en="Training" /></h2>
        <Programs items={courses} />
      </section>

      <section>
        <h2><T bn="সাম্প্রতিক লেখা" en="Latest posts" /></h2>
        <div className="posts">
          {[0, 1, 2].map((i) => {
            const p = posts[i];
            return (
              <article key={i} className="card">
                <div className="photo"><Icon name="book" size={48} /></div>
                <div className="body">
                  {p ? (
                    <>
                      <small>{p.date}</small>
                      <h3><a href={`/blog/${p.slug}`}>{p.title}</a></h3>
                      <p>{p.body[0]}</p>
                    </>
                  ) : <p><T bn="নতুন লেখা শিগগিরই আসছে।" en="A new post is coming soon." /></p>}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="donate">
        <h2><T bn="সহযোগিতা করুন" en="Quick donate" /></h2>
        <DonateBox />
      </section>

      <section className="call">
        <h2><T bn="জানতে বা জানাতে কল করুন" en="Call us" /></h2>
        <p className="cta">{site.phones.map((n) => <a key={n} className="btn" href={`tel:${n.replace("-", "")}`}>{n}</a>)}</p>
        <p><T bn={`কলের সময়: ${callHours.bn}`} en={`Call hours: ${callHours.en}`} /></p>
      </section>
    </>
  );
}
