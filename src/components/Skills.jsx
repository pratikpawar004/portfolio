function Skills() {
  const skills = [
    "Python",
    "SQL",
    "Power BI",
    "Excel",
    "React",
    "Flask",
    "Machine Learning",
    "OpenCV",
    "Pandas",
    "NumPy",
    "Git",
    "GitHub",
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>

      <div className="grid">
        {skills.map((skill) => (
          <div className="card" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;