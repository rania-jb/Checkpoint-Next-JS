import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <nav className={styles.nav}>
      <span className={styles.logo}>Rania</span>
      <div className={styles.links}>
        <Link href="/">Accueil</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
