const Project = ({ title, desc }) => (
  <div className="card">
    <h4>{title}</h4>
    <p className="muted">{desc}</p>
  </div>
)

export default function Projects() {
  return (
    <div className="reveal">
      <h3 className="section-title">Projects</h3>
      <div className="grid">
        <Project title="Online IQ Quiz" desc="Multilingual web platform for IQ testing with MCQs, responsive design, timed quizzes, randomized questions, and instant feedback." />
        <Project title="Basic Keylogger & Antivirus Detection Analysis" desc="Developed a keylogger and analyzed how antivirus tools detect it using signature-based and heuristic methods." />
        <Project title="Sign Language to Text Conversion" desc="Built with deep learning and CNNs for real-time gesture recognition using a camera; converts gestures into text output." />
        <Project title="Study Sync" desc="Collaborative learning platform with study rooms, chat, forums, resource sharing, and live video sessions for remote learning." />
      </div>
    </div>
  )
}


