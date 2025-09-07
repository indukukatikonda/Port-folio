import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Research from './components/Research'
import Contact from './components/Contact'
import RevealOnScroll from './components/RevealOnScroll'
import ThemeFab from './components/ThemeFab'

function App() {
  return (
    <div className="app-root">
      <RevealOnScroll />
      <Navbar />
      <main>
        <section id="home"><Hero /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills /></section>
        <section id="projects"><Projects /></section>
        <section id="experience"><Experience /></section>
        <section id="education"><Education /></section>
        <section id="research"><Research /></section>
        <section id="contact"><Contact /></section>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Indu Kukatikonda</footer>
      <ThemeFab />
    </div>
  )
}

export default App
