import React, { memo, useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { portfolioData } from "../data/portfolio";
import { staggerContainer, staggerItem } from "../utils/animations";

const ContactInfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-5 mt-8 group">
    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent-primary group-hover:scale-110 group-hover:bg-accent-primary group-hover:text-[#0a0a0a] group-hover:shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-300">
      <Icon className="w-5 h-5" />
    </div>
    <div>
      <p className="text-xs text-gray-500 mb-1 font-medium">{label}</p>
      <p className="text-sm font-semibold text-gray-200">{value}</p>
    </div>
  </div>
);

const Contact = () => {
  const { email, location, phone } = portfolioData.personal;

  // Form State
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [highlight, setHighlight] = useState(false);

  React.useEffect(() => {
    const handleHighlight = () => {
      setHighlight(true);
      setTimeout(() => setHighlight(false), 2000);
    };
    window.addEventListener("highlight-contact", handleHighlight);
    return () => window.removeEventListener("highlight-contact", handleHighlight);
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    // Prepare data for Web3Forms
    const payload = {
      access_key: "17835042-45db-4d02-a27e-374a3727660f", // Replace this with your Web3Forms access key
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.status === 200) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" }); // Clear form

        // Reset success message after 5 seconds
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        console.error("Web3Forms Error:", result);
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">
      {/* Background glow for theme consistency */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center flex flex-col items-center w-full mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            className="font-sans font-[800] text-[32px] md:text-[40px] lg:text-[48px] text-[#FFFFFF] tracking-[-1px]"
          >
            Contact
          </motion.h2>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-1 mx-auto origin-center"
          />
        </motion.div>

        <motion.div
          className={`card-glass p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row gap-16 lg:gap-24 shadow-2xl transition-all duration-500 ${highlight ? 'ring-4 ring-accent-primary shadow-[0_0_30px_rgba(6,182,212,0.5)]' : ''}`}
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Left Column: Contact Info */}
          <motion.div variants={staggerItem} className="flex-1">
            <p className="text-gray-400 text-base leading-relaxed max-w-md">
              I'm currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="mt-12 flex flex-col gap-2">
              <ContactInfoItem icon={FiMail} label="Email" value={email} />
              <ContactInfoItem icon={FiMapPin} label="Location" value={location} />
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div variants={staggerItem} className="flex-1 w-full max-w-lg mx-auto lg:mx-0">
            <div className="bg-glass-dark border border-white/10 rounded-[2rem] p-8 sm:p-10 shadow-xl relative overflow-hidden">
              <form
                className="flex flex-col gap-6 relative z-10"
                onSubmit={handleSubmit}
              >
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-gray-300 mb-2 tracking-wider uppercase">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Harikaran"
                    className="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3.5 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-accent-primary/50 focus:bg-accent-primary/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-gray-300 mb-2 tracking-wider uppercase">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="hari@example.com"
                    className="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3.5 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-accent-primary/50 focus:bg-accent-primary/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-gray-300 mb-2 tracking-wider uppercase">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full bg-transparent border border-white/10 rounded-xl px-5 py-3.5 text-sm text-gray-200 placeholder:text-gray-600 focus:outline-none focus:border-accent-primary/50 focus:bg-accent-primary/5 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all min-h-[140px] resize-none"
                  />
                </div>

                {/* Status Messages */}
                {status === "success" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-green-400 text-sm font-semibold bg-green-400/10 p-3 rounded-lg border border-green-400/20"
                  >
                    <FiCheckCircle className="w-5 h-5" />
                    Message sent successfully!
                  </motion.div>
                )}

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-sm font-semibold bg-red-400/10 p-3 rounded-lg border border-red-400/20">
                    <FiAlertCircle className="w-5 h-5" />
                    Failed to send message. Please make sure your Access Key is configured.
                  </div>
                )}

                <motion.button
                  whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                  whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
                  type="submit"
                  disabled={status === "loading"}
                  className={`btn-primary w-full mt-2 rounded-full py-4 flex items-center justify-center gap-2 transition-all outline-none
                    ${status === "loading" ? "opacity-70 cursor-wait bg-gradient-to-r from-accent-primary/50 to-secondary-500/50" : ""}
                    ${status === "success" ? "bg-gradient-to-r from-green-500 to-emerald-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]" : ""}
                  `}
                >
                  {status === "loading" ? (
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full"
                    />
                  ) : status === "success" ? (
                    <span className="flex items-center gap-2">Sent <FiCheckCircle className="w-5 h-5" /></span>
                  ) : (
                    <span className="flex items-center gap-2">Send Message <FiSend className="w-4 h-4" /></span>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Contact);
