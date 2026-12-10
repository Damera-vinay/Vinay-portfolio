export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"]
    },
    {
      title: "Backend & Programming",
      skills: ["Java", "REST APIs", "Git & GitHub"]
    },
    {
      title: "AI & Data",
      skills: ["YOLO 11", "Computer Vision", "Roboflow", "Data Annotation", "Data Operations"]
    }
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>
      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <div key={index} className="card">
            <h3>{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, idx) => (
                <span key={idx} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}