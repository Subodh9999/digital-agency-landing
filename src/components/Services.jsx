import { motion } from "framer-motion"

function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "High-performance websites built with modern tech stack."
    },
    {
      title: "UI/UX Design",
      desc: "Clean, conversion-focused design systems."
    },
    {
      title: "SaaS Platforms",
      desc: "Scalable SaaS applications for startups."
    }
  ]

  return (
    <section id="services"
      style={{
        padding: "120px 8%",
        textAlign: "center",
        position: "relative"
      }}
    >
      <h2 style={{ fontSize: "42px", marginBottom: "60px" }}>
        Our Services
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px"
        }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="glass-card"
          >
            <h3 style={{ marginBottom: "15px" }}>
              {service.title}
            </h3>
            <p style={{ opacity: 0.8 }}>
              {service.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Services