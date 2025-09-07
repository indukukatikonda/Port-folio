export default function Navbar() {
  const onClick = (event, id) => {
    event.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const link = (id, label) => (
    <a href={`#${id}`} onClick={(e) => onClick(e, id)}>{label}</a>
  )

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand">Indu Kukatikonda</div>
        <div className="nav-links">
          {link('home', 'Home')}
          {link('about', 'About')}
          {link('skills', 'Skills')}
          {link('projects', 'Projects')}
          {link('experience', 'Experience')}
          {link('education', 'Education')}
          {link('contact', 'Contact')}
        </div>
        {/* theme button moved to floating FAB */}
      </div>
    </nav>
  )
}


