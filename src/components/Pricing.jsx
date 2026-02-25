import { motion } from "framer-motion"

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$29",
      features: ["Basic Website", "Email Support", "1 Month Maintenance"],
      highlight: false
    },
    {
      name: "Pro",
      price: "$79",
      features: ["Full SaaS Website", "Priority Support", "3 Months Maintenance"],
      highlight: true
    },
    {
      name: "Enterprise",
      price: "$149",
      features: ["Custom Platform", "24/7 Support", "Dedicated Team"],
      highlight: false
    }
  ]

  return (
    <section
      id="pricing"
      style={{
        padding: "120px 8%",
        textAlign: "center"
      }}
    >
      <h2 style={{ fontSize: "42px", marginBottom: "60px" }}>
        Pricing Plans
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px"
        }}
      >
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`pricing-card ${plan.highlight ? "highlight" : ""}`}
          >
            <h3>{plan.name}</h3>
            <h1 style={{ margin: "20px 0" }}>{plan.price}</h1>

            <ul style={{ listStyle: "none", padding: 0 }}>
              {plan.features.map((feature, i) => (
                <li key={i} style={{ margin: "10px 0", opacity: 0.8 }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>

            <button className="cta-btn" style={{ marginTop: "30px" }}>
              Choose Plan
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Pricing