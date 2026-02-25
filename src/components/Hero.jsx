import { useEffect, useRef } from "react"
import { gsap } from "gsap"

function Hero() {

  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    gsap.from(titleRef.current, {
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out"
    })

    gsap.from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.3
    })

    gsap.from(buttonRef.current, {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 0.6
    })
  }, [])

  return (
    <section 
      id = "home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "0 20px",
        overflow: "hidden"
      }}
    >

      {/* Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Content */}
        <div 
  style={{ 
    position: "relative", 
    zIndex: 1,
    maxWidth: "1000px",
    width: "100%",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  }}
>

        <h1
  ref={titleRef}
  style={{
    fontSize: "clamp(48px, 6vw, 72px)",
    fontWeight: "800",
    background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    maxWidth: "800px",
    margin: "0 auto",
    textAlign: "center",
    lineHeight: "1.1",
    textShadow: "0 0 25px rgba(139,92,246,0.35)"
  }}
>
          We Build SaaS-Level Digital Products
        </h1>

        <p
  ref={subtitleRef}
  style={{
    fontSize: "20px",
    maxWidth: "600px",
    lineHeight: "1.7",
    color: "#cbd5e1",
    fontWeight: "400",
    textAlign: "center",
    margin: "25px auto 0 auto"
  }}
>
          High-converting websites and digital experiences
          <br />
          designed to scale your business.
        </p>

        <button ref={buttonRef} className="cta-btn">
          Get Started
        </button>
      <div className="scroll-indicator">
  <div className="mouse">
    <div className="wheel"></div>
  </div>
</div>
      </div>

    </section>
  )
}

export default Hero