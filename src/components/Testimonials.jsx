import { motion } from "framer-motion"

function Testimonials() {
  const testimonials = [
    {
      name: "Aman Verma",
      role: "Startup Founder",
      text: "DigitalAgency transformed our product into a scalable SaaS platform. Highly professional team!"
    },
    {
      name: "Priya Sharma",
      role: "Marketing Head",
      text: "Our conversions increased by 40% after redesign. Clean, modern and performance-focused."
    },
    {
      name: "Rahul Mehta",
      role: "Tech Entrepreneur",
      text: "Outstanding development quality and communication. Would definitely recommend."
    }
  ]

  return (
    <section
      id ="testimonials"
      style={{
        padding: "120px 8%",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "42px", marginBottom: "60px" }}>
        What Our Clients Say
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px"
        }}
      >
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="glass-card"
          >
            <p style={{ marginBottom: "20px", opacity: 0.85 }}>
              "{item.text}"
            </p>

            <div style={{ marginTop: "20px" }}>
              <strong>{item.name}</strong>
              <div style={{ fontSize: "14px", opacity: 0.6 }}>
                {item.role}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials