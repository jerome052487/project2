import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile1.jpg";
import resume from "../assets/resume.pdf";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Aspiring Virtual Assistant | Creative & Tech-Savvy";
  const speed = 80;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const floatVariants = {
    animate: {
      y: ["0px", "-20px", "0px"],
      x: ["0px", "15px", "0px"],
      transition: { duration: 4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" },
    },
  };

  return (
    <section
      id="hero"
      className="pt-24 md:pt-32 lg:pt-36 min-h-screen flex flex-col md:flex-row items-center justify-between
                 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-300
                 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6 animate-gradient-x relative overflow-hidden"
    >
      {/* Text content */}
      <div className="flex-1 text-center md:text-left space-y-8 px-4 sm:px-8 md:px-12" data-aos="fade-right">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          AIME REAMBONANZA LUMAHANG
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl lg:text-3xl font-semibold text-blue-600 dark:text-blue-400 h-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {text}
        </motion.h2>

        <motion.p
          className="text-gray-700 dark:text-gray-300 max-w-lg mx-auto md:mx-0 text-lg md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Passionate about providing efficient admin support, research, and
          creative solutions to help businesses grow.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <a
            href={resume}
            download="Aime-Resume.pdf"
            className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-3xl shadow-lg hover:shadow-xl hover:bg-blue-700 transition duration-300"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-pink-500 text-white font-semibold rounded-3xl shadow-lg hover:shadow-xl hover:bg-pink-600 transition duration-300"
          >
            Hire Me
          </a>
        </motion.div>
      </div>

      {/* Profile Image with Neon Glow & Floating Shapes */}
      <motion.div
        className="flex-1 flex justify-center mt-12 md:mt-0 relative"
        data-aos="fade-left"
      >
        <div className="absolute w-96 h-96 rounded-full bg-gradient-radial from-purple-500 via-purple-400 to-transparent opacity-80 blur-3xl animate-neon z-0"></div>
        <div className="absolute w-104 h-104 rounded-full bg-gradient-radial from-purple-400 via-purple-300 to-transparent opacity-50 blur-2xl animate-neon z-0"></div>

        <motion.div
          className="absolute top-10 left-10 w-6 h-6 bg-purple-400 rounded-full opacity-50 z-10"
          variants={floatVariants}
          animate="animate"
        />
        <motion.div
          className="absolute bottom-16 right-12 w-10 h-10 bg-pink-400 rounded-full opacity-40 z-10"
          variants={floatVariants}
          animate="animate"
          transition={{ duration: 6, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 right-24 w-4 h-4 bg-blue-400 rounded-full opacity-30 z-10"
          variants={floatVariants}
          animate="animate"
          transition={{ duration: 5, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
        />

        <img
          src={profile}
          alt="Profile"
          className="relative w-80 h-80 md:w-96 md:h-96 object-cover rounded-full shadow-xl z-20"
        />
      </motion.div>
    </section>
  );
}
