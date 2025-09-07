const Group = ({ title, items }) => (
  <div className="card">
    <h4>{title}</h4>
    <div className="skills-list">
      {items.map((s) => (
        <span className="chip" key={s}>{s}</span>
      ))}
    </div>
  </div>
)

export default function Skills() {
  return (
    <div className="reveal">
      <h3 className="section-title">Skills</h3>
      <div className="grid">
        <Group title="Languages" items={["C", "C++", "Python", "Java", "SQL"]} />
        <Group title="Domains" items={["Web Development", "Cryptography", "Machine Learning", "DBMS"]} />
        <Group title="Frameworks" items={["React", "Node.js", "TensorFlow"]} />
        <Group title="Other" items={["Data Structures", "OOPs", "Problem Solving"]} />
      </div>
    </div>
  )
}


