import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import CursorGlow from "./components/CursorGlow"
import Certifications from "./components/Certifications"

function App() {
  return (
    <div className="bg-[#d6c0b3] min-h-screen text-black">

      <CursorGlow />

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      

    </div>
  )
}

export default App