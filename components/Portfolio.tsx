/* eslint-disable @next/next/no-img-element */
import { Inter, Newsreader } from "next/font/google";
import Link from "next/link";
import styles from "./Portfolio.module.css";

const serif = Newsreader({ subsets: ["latin", "vietnamese"], weight: ["400", "700"], variable: "--serif" });
const sans = Inter({ subsets: ["latin", "vietnamese"], variable: "--sans" });

const EMAIL = "huutuanhnams@gmail.com";

const tests = [
  ["First piano lesson, and Tết at Dad's hometown, wrapping bánh chưng together", "Grade 1 · Hà Nội & Quảng Trị"],
  ["First program: a Solar System in Scratch, with a song for every planet", "Grade 4"],
  ["Broke my wrist in a bike accident, then spent a year learning to use my right hand and play piano again", "Age 10"],
  ["Taught myself competitive programming, then IOI Silver as the first 10th grader on Vietnam's team", "Grade 8 → 2024"],
  ["Two olympiads back to back: IOAI Gold, then IOI Gold", "2026"],
  ["Using code for other people: teaching an AI olympiad team, running a code camp for 500 kids, delivering meals to hospital patients", "2024 → 2026"],
  ["Gap year: building AI tools with pomelo farmers, AI research on early fire detection, and more tech projects", "Now"],
];

const press: { year?: string; name?: string; image?: string; text: string; source: string }[] = [
  { year: "2026", name: "VNU Bulletin, no. 410", text: "METRIXA, an AI system that maps Vietnamese research, wins the Promising Award at Data for Life 2025,", source: "VNU Bulletin, no. 410" },
  { year: "2026", name: "Giáo dục Việt Nam", text: "Interview: the IOI 2026 gold medalist, gold at IOAI a week earlier, who wants to pursue Computer Science and AI,", source: "Giáo dục Việt Nam" },
  { year: "2026", name: "Vietnam News", text: "All six Vietnamese students win medals at the Asia-Pacific Informatics Olympiad 2026, with gold for Tuấn,", source: "Vietnam News" },
  { year: "2025", name: "VnExpress", text: "Vietnam in the top 4 at the International Olympiad in AI 2025, with gold for Tuấn in grade 11,", source: "VnExpress" },
  { year: "2024", name: "Tuổi Trẻ", text: "IOI 2024: all four Vietnamese students win medals, including silver for Tuấn in grade 10,", source: "Tuổi Trẻ" },
  { image: "/home/magazine.png", text: "“A meaningful thing to do”: written by Tuấn, grade 5, after visiting the National Children's Hospital,", source: "Nhi Đồng magazine, 2019" },
];

const chapters = [
  { title: "Family & Childhood", href: "/family", text: "Two parents who write software, grandparents who farm, a sister, and Tết in my father's hometown. Most of who I am started there, and during one summer when my right hand had to learn to move again." },
  { title: "Informatics & AI", href: "/informatics", text: "I taught myself competitive programming in grade 8, three or four hours every evening. It took me to EJOI, IOI and IOAI, and to a question I still can't answer: how do we keep AI in check?" },
  { title: "Projects & Research", href: "/projects", text: "Code is most useful when it leaves the screen. With pomelo farmers, researchers and teammates, I build tools people actually use, from a voice-first farming diary to a camera trap for a tiny insect." },
  { title: "Community & Teaching", href: "/community", text: "Meals for hospital patients, a summer code camp for 500 middle schoolers, disaster guides for flood-hit families, and a classroom of students I'd rather see win than win myself." },
  { title: "Life & Arts", href: "/life", text: "Piano since grade 1, notebook drawings, a big bookshelf, K-pop, League with friends, fried chicken after every contest, and long bike rides through Hà Nội's alleys." },
];

export default function Portfolio() {
  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <section className={`${styles.container} ${styles.profile}`}>
        <img className={styles.avatar} src="/home/avatar.png" alt="Nguyễn Hữu Tuấn" />
        <div>
          <h1>Nguyễn Hữu Tuấn</h1>
          <p className={styles.lead}>
            Hi! I&apos;m Tuấn, from Hà Nội, Việt Nam. Informatics olympiad kid, piano player since
            grade 1, now spending a gap year building AI tools with pomelo farmers.
          </p>
          <div className={styles.buttons}>
            <a href={`mailto:${EMAIL}`}>✉ Email</a>
            <Link href="/informatics">Informatics &amp; AI</Link>
          </div>
        </div>
      </section>

      <section className={styles.terminal}>
        <div className={styles.terminalHead}>
          <span>Submission #1</span>
          <span>author: Nguyễn Hữu Tuấn</span>
          <span>Running test 7…</span>
        </div>
        <ol>
          {tests.map(([text, when], i) => (
            <li key={when} className={i === tests.length - 1 ? styles.running : undefined}>
              <span>Test {i + 1}</span>
              <p>{text}<small>{when}</small></p>
              <em>{i === tests.length - 1 ? "running" : "passed"}</em>
            </li>
          ))}
        </ol>
        <div className={styles.terminalFoot}>
          <strong>Still running…</strong>
          <span>6 / 7 tests passed so far · memory: everyone who helped</span>
        </div>
      </section>

      <section className={styles.question}>
        <span>{"// next problem"}</span>
        <h2>How do we keep AI doing what people actually need, even as it gets smarter?</h2>
        <p>I don&apos;t have the answer yet. It&apos;s the problem I want to work on next.</p>
      </section>

      <section className={`${styles.container} ${styles.about}`}>
        <div>
          <h2>About me</h2>
          <p>
            My name is Nguyễn Hữu Tuấn, and I grew up in Hà Nội. My parents write software; my
            grandparents are farmers in Quảng Trị who lived through the war. I grew up somewhere in
            between: two laptops coming home every evening, and a mat full of dong leaves every Tết
            in my father&apos;s hometown. From my family I learned that the best way to love people
            is to show up for them: fix the phone, carry the meals, sit beside someone while they
            get it wrong.
          </p>
        </div>
        <div className={styles.photos}>
          <img src="/home/about-1.png" alt="Tuấn as a child with his dad" />
          <img src="/home/about-2.png" alt="Tuấn as a child beside a flower pot" />
          <img src="/home/about-3.png" alt="Wrapping bánh chưng at Tết" />
        </div>
      </section>

      <div className={styles.banner}>
        <img src="/home/champion.png" alt="Tuấn at the English Champion contest" />
      </div>

      <section className={`${styles.container} ${styles.personality}`}>
        <div>
          <h2>Quiet, steady,<br />a little stubborn.</h2>
          <p>
            I&apos;m quiet the first time you meet me, but give me a microphone, especially in
            English, and I&apos;m completely at home. I&apos;m a slow-and-steady person: when I
            broke my wrist at ten, it took a year to play piano again, and I kept going one bar at a
            time. I love problems that push back, mostly in code. My friends know me as the one with
            strong opinions about fried chicken. My family knows me as the person who fixes
            everything with a screen.
          </p>
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`}>
        <h2>Featured in the News</h2>
        <div className={styles.press}>
          {press.map((p) => (
            <article key={p.source}>
              {p.image ? (
                <img src={p.image} alt="Article in Nhi Đồng magazine" />
              ) : (
                <div className={styles.pressCard}>
                  <span>IN THE PRESS · {p.year}</span>
                  <h3>{p.name}</h3>
                </div>
              )}
              <p>{p.text} <cite>{p.source}</cite></p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.container} ${styles.section}`}>
        <h2>My life so far</h2>
        <p className={styles.intro}>Everything above, chapter by chapter. Open one to read the details.</p>
        <div className={styles.chapters}>
          {chapters.map((c, i) => (
            <article key={c.href}>
              <span>Chapter {i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <Link href={c.href} aria-label={`See more: ${c.title}`}>See more →</Link>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <span>{"// say hello"}</span>
        <h2>Let&apos;s talk.</h2>
        <p>About code, AI safety, pomelos, or fried chicken. I&apos;d love to hear from you.</p>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <small>Nguyễn Hữu Tuấn · Hà Nội, Việt Nam · Class of 2026</small>
      </footer>
    </div>
  );
}
