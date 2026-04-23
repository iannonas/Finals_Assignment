function AboutSkills() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Git',
    'UI/UX Basics',
  ]

  return (
    <section className="section">
      <h3 className="section-title">Technical Skills</h3>
      <div className="tag-list">
        {skills.map((skill) => (
          <span key={skill} className="tag-pill">
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}

export default AboutSkills
