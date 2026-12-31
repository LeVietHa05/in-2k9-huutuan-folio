import styles from "./Intro.module.css";
import Link from "next/link";

const links = [
  { label: "Home", href: "/home" },
  { label: "Family", href: "/family" },
  { label: "Informatics & AI", href: "/informatics" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/community" },
  { label: "Life & Arts", href: "/life" },
];

const items = links.map((l) => (
  <li key={l.href}>
    <Link href={l.href}>{l.label}</Link>
  </li>
));

export default function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          Nguyễn Hữu Tuấn
        </Link>
        <ul className={styles.links}>{items}</ul>
        <details className={styles.menu}>
          <summary aria-label="Menu">☰</summary>
          <ul>{items}</ul>
        </details>
      </nav>
    </header>
  );
}
