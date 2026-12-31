/* eslint-disable @next/next/no-img-element */
import { Inter, Newsreader } from "next/font/google";
import Link from "next/link";
import styles from "./ChapterPage.module.css";

const serif = Newsreader({ subsets: ["latin", "vietnamese"], weight: ["400", "700"], variable: "--serif" });
const sans = Inter({ subsets: ["latin", "vietnamese"], variable: "--sans" });

const EMAIL = "huutuanhnams@gmail.com";

export type Entry = {
  title: string;
  when: string;
  text: string;
  /** width = chiều rộng ảnh trong Figma, dùng để chia tỉ lệ cột */
  photos?: { src: string; alt: string; width: number }[];
};

type Props = {
  chapter: number;
  title: string;
  intro: string;
  entries: Entry[];
  next: { label: string; href: string };
};

export default function ChapterPage({ chapter, title, intro, entries, next }: Props) {
  return (
    <div className={`${styles.page} ${serif.variable} ${sans.variable}`}>
      <div className={styles.container}>
        <header className={styles.heading}>
          <span>Chapter {chapter}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>

        {entries.map((e, i) => (
          <section key={e.title} className={styles.entry}>
            <div>
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <h2>{e.title}</h2>
              <span className={styles.when}>{e.when}</span>
            </div>
            <div>
              {e.photos && (
                <div
                  className={styles.photos}
                  style={{ "--cols": e.photos.map((p) => `${p.width}fr`).join(" ") } as React.CSSProperties}
                >
                  {e.photos.map((p) => (
                    <img key={p.src} src={p.src} alt={p.alt} />
                  ))}
                </div>
              )}
              <p className={e.photos ? styles.text : styles.quote}>{e.text}</p>
            </div>
          </section>
        ))}

        <nav className={styles.pager}>
          <Link href="/home">← Home</Link>
          <Link href={next.href}>Next: {next.label} →</Link>
        </nav>
      </div>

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
