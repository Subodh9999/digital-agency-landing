import { motion } from "framer-motion"
import emailjs from "@emailjs/browser"
import { useRef, useState } from "react"

function Contact() {
  const form = useRef()
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState("")

  const [startTime] = useState(Date.now())

  const sendEmail = (e) => {
  e.preventDefault()

  // 🚨 Spam Check
  const honeypot = form.current.website.value
  if (honeypot) {
    console.log("Spam detected 🚫")
    return
  }

 const timeDiff = Date.now() - startTime

if (timeDiff < 3000) {
  console.log("Spam detected: submitted too fast 🚫")
  return
}

  setLoading(true)
  setStatus("")

  emailjs.sendForm(
  import.meta.env.VITE_SERVICE_ID,
  import.meta.env.VITE_TEMPLATE_ID,
  form.current,
  import.meta.env.VITE_PUBLIC_KEY
)

  .then(() => {
    setStatus("success")
    setLoading(false)
    form.current.reset()
    setTimeout(() => setStatus(""), 3000)
  })
  .catch((error) => {
    console.error(error)
    setStatus("error")
    setLoading(false)
  })
}

  return (
    <section id="contact" style={{ padding: "120px 8%", textAlign: "center" }}>
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        style={{ fontSize: "42px", marginBottom: "60px" }}
      >
        Let’s Build Something Great
      </motion.h2>

      <motion.form
  ref={form}
  onSubmit={sendEmail}
  className="contact-form"
>

  {/* Honeypot Field (Spam Trap) */}
  <input
    type="text"
    name="website"
    style={{ display: "none" }}
    tabIndex="-1"
    autoComplete="off"
  />

  <input 
    type="text" 
    name="name" 
    placeholder="Your Name" 
    required 
  />

  <input 
    type="email" 
    name="email" 
    placeholder="Your Email" 
    required 
  />

  <textarea 
    name="message" 
    placeholder="Your Message" 
    rows="5" 
    required
  ></textarea>

  <button 
  type="submit" 
  className="cta-btn"
  disabled={loading}
  style={{
    opacity: loading ? 0.6 : 1,
    cursor: loading ? "not-allowed" : "pointer"
  }}
>
  {loading ? "Sending..." : "Send Message"}
</button>

{status === "success" && (
  <p style={{ color: "#4ade80", marginTop: "20px" }}>
    ✅ Message sent successfully!
  </p>
)}

{status === "error" && (
  <p style={{ color: "#f87171", marginTop: "20px" }}>
    ❌ Something went wrong. Try again.
  </p>
)}

</motion.form>
    </section>
  )
}

export default Contact