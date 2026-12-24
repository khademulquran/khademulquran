import { site } from "../../lib/site";
import T from "../../components/T";

export default function Donate() {
  return (
    <main>
      <h2><T bn="অনুদান" en="Donate" /></h2>
      <p><T bn="আপনার সহযোগিতা মানুষের শিক্ষা, চিকিৎসা ও প্রয়োজনে কাজে লাগবে।" en="Your support helps with education, treatment and urgent needs." /></p>
      <dl>
        {["বিকাশ / bKash", "নগদ / Nagad", "রকেট / Rocket"].map((w) => (
          <div key={w}><dt>{w}</dt><dd>{site.wallet}</dd></div>
        ))}
      </dl>
      <h3><T bn="ব্যাংক ট্রান্সফার" en="Bank transfer" /></h3>
      {[
        ["Premier Bank", "Barishal Branch", "KHADEMUL QURAN COMPLEX", "0011200000041"],
        ["Pubali Bank PLC", "Rajapur Branch, Jhalokathi", "KHADEMUL QURAN JUBO SONGSTHA O PATHAGAR", "1051101210661"],
      ].map(([bank, branch, name, no]) => (
        <article key={no} lang="en">
          <strong>{bank}</strong>
          <p>{branch}<br />A/C Name: {name}<br />A/C No: <strong>{no}</strong></p>
        </article>
      ))}
      <p><T bn="টাকা পাঠানোর পর ট্রানজেকশন আইডি মেসেজ করে রসিদ নিন।" en="After sending, message us the transaction ID to get a receipt." /></p>
    </main>
  );
}
