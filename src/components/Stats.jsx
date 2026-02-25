import { useEffect, useState } from "react"
import { motion } from "framer-motion"

function Counter({ target }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1500
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [target])

  return <span>{count}+</span>
}

function Stats() {
  return (
    <section
    id = "stats"
      style={{
        padding: "120px 8%",
        textAlign: "center"
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={{ fontSize: "40px", marginBottom: "80px" }}
      >
        Trusted By Growing Businesses
      </motion.h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="glass-card"
        >
          <h1><Counter target={120} /></h1>
          <p>Projects Delivered</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="glass-card"
        >
          <h1><Counter target={75} /></h1>
          <p>Happy Clients</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          viewport={{ once: true }}
          className="glass-card"
        >
          <h1><Counter target={300} /></h1>
          <p>Revenue Generated (K)</p>
        </motion.div>
      </div>
    </section>
  )
}

export default Stats