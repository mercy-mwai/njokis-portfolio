"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import Banner from "../../components/Banner";
import Footer from "../../components/Footer";

const contactLinks = [
  { href: "mailto:mercyneemam@gmail.com", icon: <FaEnvelope />, label: "mercyneemam@gmail.com" },
  { href: "https://github.com/mercy-mwai", icon: <FaGithub />, label: "GitHub", newTab: true },
  { href: "https://www.linkedin.com/in/mercy-mwai-aa7214279/", icon: <FaLinkedin />, label: "LinkedIn", newTab: true },
  { href: "https://x.com/NjokiiMwai", icon: <FaTwitter />, label: "X (Twitter)", newTab: true },
  { href: "tel:+254703574893", icon: <FaPhone />, label: "+254 703 574 893" },
];

const inputClass =
  "w-full px-4 py-2 rounded-md bg-white/10 border border-white/20 text-white " +
  "placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all";

const ContactLink = ({ href, icon, label, newTab }) => (
  <a
    href={href}
    target={newTab ? "_blank" : "_self"}
    rel={newTab ? "noopener noreferrer" : undefined}
    className="flex items-center gap-3 bg-white/10 border border-white/20 rounded-md px-3 py-2 hover:bg-purple-400 hover:text-black transition duration-300"
  >
    {icon}
    <span className="text-lg">{label}</span>
  </a>
);

const emptyForm = { name: "", email: "", content: "" };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  // "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState("idle");

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      setFormData(emptyForm);
      setStatus("success");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    }
  };

  return (
    <Banner>
      <Nav />

      <section className="bg-black/10 text-white px-6 py-16 md:px-20 min-h-screen">
        <motion.h1
          className="text-3xl sm:text-4xl font-bold mb-8 text-center pt-20"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-purple-400">Get in Touch</span>
        </motion.h1>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Left: contact info */}
          <div className="w-full md:w-1/2 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-purple-400 mb-4">
                Feel free to reach out!
              </h2>
              <p className="text-lg text-white">
                Collaboration, job opportunities, or just saying hello — I&apos;m
                excited to connect with you!
              </p>
            </div>

            <div className="space-y-4 text-gray-200">
              {contactLinks.map((link) => (
                <ContactLink key={link.label} {...link} />
              ))}
            </div>
          </div>

          {/* Right: contact form */}
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="text-3xl font-bold text-purple-400 mb-4">
              Send me a message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-1 text-sm text-gray-200">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="email" className="block mb-1 text-sm text-gray-200">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="content" className="block mb-1 text-sm text-gray-200">
                  Message
                </label>
                <textarea
                  id="content"
                  name="content"
                  placeholder="How can I help?"
                  value={formData.content}
                  onChange={handleChange}
                  rows={4}
                  required
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-purple-500 hover:bg-purple-600 transform hover:scale-105 transition duration-300 text-white font-semibold py-2 rounded-md disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </form>

            <div aria-live="polite">
              {status === "success" && (
                <div className="bg-green-500 text-white px-4 py-2 rounded-md text-center">
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}
              {status === "error" && (
                <div className="bg-red-500 text-white px-4 py-2 rounded-md text-center">
                   Something went wrong. Please try again, or email me directly.
                </div>
              )}
            </div>
          </div>
        </div>

        <Footer />
      </section>
    </Banner>
  );
};

export default Contact;