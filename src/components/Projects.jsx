function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="grid">
        <div className="project-card">
          <h3>AQI Prediction System</h3>

          <p>
            Machine learning model for air quality
            forecasting using Python and Power BI.
          </p>
        </div>

        <div className="project-card">
          <h3>Face Detection Attendance</h3>

          <p>
            Real-time attendance system using
            Flask and OpenCV.
          </p>
        </div>

        <div className="project-card">
          <h3>Screen Time Analysis</h3>

          <p>
            Interactive Power BI dashboard for
            children's screen usage analysis.
          </p>
        </div>

        <div className="project-card">
          <h3>Student Database Analysis</h3>

          <p>
            SQL-based analytics and reporting
            system.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;