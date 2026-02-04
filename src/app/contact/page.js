import styles from "../styles/Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Contact</h2>

      <p className={styles.text}>
        Intéressé(e) par mon profil ?  
        N’hésitez pas à me contacter.
      </p>

      <div className={styles.card}>
        <p>
          📧 <span>rnya001@gmail.com</span>
        </p>
        <p>
          💼 <a href="#" target="_blank">LinkedIn</a> / <a href="https://github.com/rania-jb" target="_blank">GitHub</a>
        </p>
      </div>
    </section>
  );
}
