import styles from "../styles/Skills.module.css";

export default function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "Next js",
    "TypeScript", "React", "Redux", "Git",
    
  ];

  return (
    <section className={styles.page}>
      <h2 className={styles.title}>SKILLS</h2>

      <div className={styles.grid}>
        {skills.map(skill => (
          <div key={skill} className={styles.card}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
