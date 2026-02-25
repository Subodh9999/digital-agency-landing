import { useState } from "react"
import { motion } from "framer-motion"

function Navbar() {
  const [open, setOpen] = useState(false)

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (!element) return

    const yOffset = -80
    const y =
      element.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset

    window.scrollTo({ top: y, behavior: "smooth" })
    setOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          padding: "20px 8%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backdropFilter: "blur(10px)",
          background: "rgba(15, 23, 42, 0.7)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          zIndex: 1000
        }}
      >
        {/* Logo */}
        <h2
          style={{
            fontWeight: "700",
            fontSize: "20px",
            background: "linear-gradient(90deg,#6366f1,#8b5cf6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            cursor: "pointer"
          }}
          onClick={() => scrollToSection("home")}
        >
          DigitalAgency
        </h2>

        {/* Desktop Menu */}
        <div className="desktop-menu">
          {["services", "pricing", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="nav-link"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setOpen(!open)}
        >
          ☰
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="mobile-menu">
          {["services", "pricing", "contact"].map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>
      )}
    </>
  )
}

export default Navbar