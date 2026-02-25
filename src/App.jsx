import { useEffect, useState } from "react"
import Navbar from "./components/Navbar.jsx"
import Hero from "./components/Hero.jsx"
import Services from "./components/Services"
import Pricing from "./components/Pricing"
import Stats from "./components/Stats"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  const [loading, setLoading] = useState(true)

   useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 1500)
  }, [])
  
useEffect(() => {
  let ticking = false

  const updateProgress = () => {
    const scrollTop = window.scrollY
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight

    const scrollPercent = (scrollTop / docHeight) * 100

    const progressBar = document.querySelector(".scroll-progress")

    if (progressBar) {
      progressBar.style.width = scrollPercent + "%"
    }

    ticking = false
  }

  const handleScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateProgress)
      ticking = true
    }
  }

  window.addEventListener("scroll", handleScroll)
  return () => window.removeEventListener("scroll", handleScroll)
}, [])

  if (loading) {
    return <div className="loader">Loading...</div>
  }


  return (
    <>
      <div className="scroll-progress"></div>
      
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App