import styles from "../styles/Projects.module.css";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Next.js",
      desc: "Portfolio moderne avec SEO optimisé",
      image: "/images/app1.jpg",
    },
    {
      title: "Task Manager",
      desc: "Application React pour gérer des tâches",
      image: "/images/app2.jpg",
    },
  ];

  return (
    <section className={styles.page}>
      <h2 className={styles.title}>Projets</h2>

      <div className={styles.projectsGrid}>
        {projects.map((p) => (
          <div key={p.title} className={styles.project}>
            <Image
              src={p.image}
              alt={p.title}
              width={300}
              height={180}
              className={styles.image}
            />
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
