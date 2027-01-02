"use client";

import { Newsreader } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./Header.module.css";

const newsreader = Newsreader({
  subsets: ["latin", "vietnamese"],
  weight: "400",
});

const links = [
  { label: "Home", href: "/home" },
  { label: "Family", href: "/family" },
  { label: "Informatics & AI", href: "/informatics" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/community" },
  { label: "Life & Arts", href: "/life" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = links.map((l) => (
    <li key={l.href}>
      <Link
        href={l.href}
        aria-current={pathname === l.href ? "page" : undefined}
        onClick={(e) =>
          e.currentTarget.closest("details")?.removeAttribute("open")
        }
      >
        {l.label}
      </Link>
    </li>
  ));

  return (
    <header
      className={`${styles.header} ${newsreader.className} ${scrolled ? styles.scrolled : ""}`}
    >
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          Nguyễn Hữu Tuấn
        </Link>
        <ul className={styles.links}>{items}</ul>
        {/* key: đổi trang thì menu tự đóng */}
        <details key={pathname} className={styles.menu}>
          <summary aria-label="Menu">
            <span />
            <span />
            <span />
          </summary>
          <ul>{items}</ul>
        </details>
      </nav>
    </header>
  );
}
