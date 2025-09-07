const EduRow = ({ where, period, detail }) => (
  <div className="card">
    <h4>{where}</h4>
    <p className="muted">{period}</p>
    <p>{detail}</p>
  </div>
)

export default function Education() {
  return (
    <div className="reveal">
      <h3 className="section-title">Education</h3>
      <div className="grid">
        <EduRow where="Bachelor’s Degree — SRM University - AP" period="2022 – 2026" detail="CGPA: 7.5" />
        <EduRow where="Class 12th" period="2021 – 2022" detail="Percentage: 96.3" />
        <EduRow where="Class 10th" period="2019 – 2020" detail="Percentage: 99.33" />
      </div>
    </div>
  )
}


