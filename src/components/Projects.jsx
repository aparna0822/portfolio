const projects = [
  {
    title: 'Project Sources',
    description:
      'A web platform that lets students discover projects already completed by seniors, helping them gather fresh ideas and inspiration for their own upcoming projects. Contributed as a team member with a focus on programming.',
    tech: 'PHP, HTML, CSS, JavaScript, MySQL',
    link: '#',
  },
  {
    title: 'Road Accident Prediction',
    description:
      'A web application that predicts road accidents and visualizes statistical data. Built with Python using NumPy and Scikit-learn, with the main focus on accident prediction and data analysis. Contributed as a team member with a focus on programming.',
    tech: 'Python, Streamlit, NumPy, Scikit-learn',
    link: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} className="project-link">View Projects →</a>
          </div>
        ))}
      </div>
    </section>
  )
}