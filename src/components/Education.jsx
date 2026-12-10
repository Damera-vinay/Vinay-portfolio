
export default function Education() {
  const educationList = [
    {
      degree: "Bachelor of Technology",
      field: "Computer Science and Engineering",
      college: "Hyderabad Institute of Technology and Management (HITAM)",
      year: "2021 – 2026",
      location: "Hyderabad, Telangana"
    },
    {
      degree: "Intermediate (MPC)",
      field: "Mathematics, Physics and Chemistry",
      college: "SRM Junior College, Hanamkonda",
      year: "2019 – 2021",
      location: "Telangana"
    },
    {
      degree: "Secondary School Certificate (SSC)",
      field: "School Education",
      college: "Pragathi Vidya Nilayam",
      year: "2019",
      location: "Palakurthy, Jangaon"
    }
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>

      <div className="projects-grid">
        {educationList.map((item, index) => (
          <div className="card" key={index}>
            <h3>{item.degree}</h3>
            <p>{item.field}</p>
            <h4>{item.college}</h4>
            <p>{item.year}</p>
            <p>{item.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
