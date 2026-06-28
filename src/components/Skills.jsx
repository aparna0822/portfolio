const skillGroups = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Redux', 'Vite'] },
  { category: 'Backend', items: ['Java', 'Node.js'] },
  { category: 'Database', items: ['SQL', 'MongoDB'] },
  { category: 'Tools', items: ['Git', 'Visual Studio Code', 'Postman'] },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      {skillGroups.map((group) => (
        <div key={group.category} className="skill-group">
          <h3 className="skill-group-title">{group.category}</h3>
          <ul className="skills-list">
            {group.items.map((skill) => (
              <li key={skill} className="skill-item">{skill}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}