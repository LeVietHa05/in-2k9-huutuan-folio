import { Newsreader } from "next/font/google";
import styles from "./Intro.module.css";
import Header from "./Header";
import Link from "next/link";

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  weight: "400",
});

export default function Intro() {
  return (
    <section id="intro" className={`${styles.intro} ${newsreader.className}`}>
      <Header />

      <Link href="/home" className={styles.hero} aria-label="Vào trang Home">
        <div className={styles.hero}>
          <div className={styles.stage}>
            <div className={styles.notes} aria-hidden="true" />

            <h1 className={styles.title}>
              <span>Nguyễn</span> <span>Hữu Tuấn</span>
            </h1>
            <p className={styles.subtitle}>Portfolio</p>

            {/* eslint-disable @next/next/no-img-element */}
            <img className={styles.pianoRight} src="/intro/piano.png" alt="" />
            <img className={styles.pianoLeft} src="/intro/piano.png" alt="" />
          </div>
        </div>
      </Link>
    </section>
  );
}
