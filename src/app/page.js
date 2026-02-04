import styles from "./styles/Home.module.css";
import Image from "next/image";

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1>
          Bonjour, je suis <span style={{color: 'black'}}>Rania</span>
        </h1>
        <p>
          Développeuse web .  
          Je concois des interfaces modernes, performantes et élégantes.
        </p>

        <div className={styles.buttons}>
          <a href="/projects" className={styles.cta}>Voir mes projets</a>
          <a href="/contact" className={styles.ctaOutline}>Me contacter</a>
        </div>
      </div>

      <div className={styles.image}>
        <Image
          src="/images/profile.webp"
          alt="Photo"
          width={220}
          height={220}
          className={styles.profile}
        />
      </div>
    </section>
  );
}
