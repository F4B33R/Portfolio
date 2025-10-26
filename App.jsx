import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * NOTE: This version uses plain HTML/CSS for layout (no external ui components).
 * If you want to integrate with your existing component library (e.g. shadcn),
 * replace the Card/Button parts accordingly.
 */

function Button({ children, variant, ...props }) {
  const base = "px-3 py-2 rounded-lg border";
  const variants = {
    default: "bg-gray-900 text-white border-transparent",
    outline: "bg-transparent text-gray-900",
    ghost: "bg-transparent text-gray-700",
    secondary: "bg-gray-700 text-white"
  };
  const cls = `${base} ${variants[variant] || ""}`;
  return <button className={cls} {...props}>{children}</button>;
}

export default function App() {
  const [section, setSection] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const projects = useMemo(() => [
    { title: "Formula Student – Electrical Systems", desc: "Rewired and optimized the full electrical system of the Formula Student car, improving reliability and safety.", img: "/images/formula_student.jpg" },
    { title: "MATLAB & Arduino Robotic Arm", desc: "Built a robotic arm controlled by MATLAB commands via Arduino; first in class to achieve this milestone.", img: "/images/robotic_arm.jpg" },
    { title: "Automatic Water-Level Bridge", desc: "Developed an automated bridge that activates upon reaching preset water levels; designed and wired control systems.", img: "/images/water_bridge.jpg" },
    { title: "Solar Panel Light Tracker", desc: "Created a solar panel tracking mechanism that follows sunlight to maximize efficiency.", img: "/images/solar_tracker.jpg" },
    { title: "Battery Cooling System – Thermal Management Case Study", desc: "Led a university team to design a fin-based thermal management system for an EV battery, applying aerodynamics and heat transfer principles.", img: "/images/battery_cooling.jpg" },
    { title: "Applied Aerodynamics: CFD Workflow for F1 Front Wing", desc: "Designed and simulated F1 front wing models using SolidWorks and CFD to analyze aerodynamic efficiency.", img: "/images/front_wing_cfd.jpg" },
    { title: "MATLAB Lap Time Simulation – Norris vs Leclerc", desc: "Simulated F1 telemetry data to analyze lap performance and sector-wise time deltas using MATLAB.", img: "/images/lap_time_simulation.jpg" },
    { title: "Interactive Telemetry and Strategy Analysis (FastF1)", desc: "Developed a Python + Streamlit dashboard for F1 telemetry and race strategy visualization.", img: "/images/fastf1_dashboard.jpg" }
  ], []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const sections = useMemo(() => ({
    home: (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center p-4 sm:p-6">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Fabeer Ahmed Malik</h1>
        <p className="text-lg mb-4">BEng Automotive and Motorsport Engineering</p>
        <p className="text-gray-600 dark:text-gray-400 mb-6">University of Huddersfield | Huddersfield, UK</p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <Button onClick={() => setSection("projects")}>View Projects</Button>
          <Button variant="outline" onClick={() => setSection("about")}>About Me</Button>
          <a href="/Fabeer_Ahmed_Malik_CV.pdf" download><Button variant="secondary">Download CV</Button></a>
        </div>
      </motion.div>
    ),
    about: (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center sm:text-left px-4">
        <h2 className="text-3xl font-semibold mb-3">About Me</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          I’m an Automotive and Motorsport Engineering student with hands-on Formula Student experience and a passion for applying theory to performance-based engineering projects.
        </p>
      </motion.div>
    ),
    projects: (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div key={i} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 150 }}>
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm mb-3 text-gray-700 dark:text-gray-300">{p.desc}</p>
              {p.img && <img src={p.img} alt={p.title} className="rounded w-full h-40 object-cover" />}
            </div>
          </motion.div>
        ))}
      </motion.div>
    ),
    contact: (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-lg mx-auto bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Contact Me</h2>
        {submitted ? (<p className="text-green-600 text-center font-medium">✅ Thank you! Your message has been sent.</p>) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="text" placeholder="Your Name" value={formData.name} onChange={(e)=>setFormData({...formData,name:e.target.value})} required className="p-2 border rounded-lg dark:bg-gray-700 dark:text-white" />
            <input type="email" placeholder="Your Email" value={formData.email} onChange={(e)=>setFormData({...formData,email:e.target.value})} required className="p-2 border rounded-lg dark:bg-gray-700 dark:text-white" />
            <textarea placeholder="Your Message" value={formData.message} onChange={(e)=>setFormData({...formData,message:e.target.value})} required className="p-2 border rounded-lg h-32 dark:bg-gray-700 dark:text-white" />
            <Button type="submit" className="w-full">Send Message</Button>
          </form>
        )}
      </motion.div>
    )
  }), [projects, formData, submitted]);

  return (
    <div className="min-h-screen p-4 sm:p-6 transition-all bg-gray-50 text-black dark:bg-gray-900 dark:text-white">
      <div className="max-w-6xl mx-auto">
        <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col sm:flex-row justify-between mb-8 items-center gap-3">
          <h1 className="text-2xl font-bold">Fabeer Ahmed Malik</h1>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant={section === "home" ? "default" : "outline"} onClick={() => setSection("home")}>Home</Button>
            <Button variant={section === "projects" ? "default" : "outline"} onClick={() => setSection("projects")}>Projects</Button>
            <Button variant={section === "about" ? "default" : "outline"} onClick={() => setSection("about")}>About</Button>
            <Button variant={section === "contact" ? "default" : "outline"} onClick={() => setSection("contact")}>Contact</Button>
            <Button variant="ghost" aria-label="Toggle dark mode" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}</Button>
          </div>
        </motion.nav>

        <AnimatePresence mode="wait">
          <motion.div key={section} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.4 }}>
            {sections[section]}
          </motion.div>
        </AnimatePresence>

        <footer className="mt-16 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>📧 fabeerahmed0@gmail.com | 📱 07833 642915</p>
          <p>© {new Date().getFullYear()} Fabeer Ahmed Malik. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
