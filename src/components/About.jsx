import { motion } from "framer-motion";
import { FaClock, FaFolderOpen, FaSmile } from "react-icons/fa";
import profile from "../assets/profile.jpg";
import linesBg from "../assets/lines.png";

export default function About() {
  const stats = [
    { label: "Experience", value: "3+ Years", icon: <FaClock className="text-2xl" /> },
    { label: "Projects", value: "50+ Completed", icon: <FaFolderOpen className="text-2xl" /> },
    { label: "Clients", value: "20+ Satisfied", icon: <FaSmile className="text-2xl" /> },
  ];

  const floatVariants = {
    animate: {
      y: ["0px", "-20px", "0px"],
      x: ["0px", "15px", "0px"],
      transition: { duration: 4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" },
    },
  };

  return (
    <section
      id="about"
      className="pt-20 md:pt-28 lg:pt-32 pb-12 min-h-screen flex flex-col md:flex-row items-center justify-center
                 bg-gradient-to-r from-pink-200 via-purple-200 to-blue-300
                 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6 relative overflow-hidden"
    >
      {/* Vector line patterns overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url(${linesBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.15,
        }}
      />

      {/* Image with Neon Glow, Animated Floating Shapes & Curved Lines */}
      <motion.div
        className="flex-1 flex justify-center mb-12 md:mb-0 px-4 md:px-8 relative z-10"
        data-aos="fade-right"
      >
        {/* Neon Glow Layers */}
        <div className="absolute w-96 h-96 rounded-full bg-gradient-radial from-purple-500 via-purple-400 to-transparent opacity-70 blur-3xl animate-neon z-0"></div>
        <div className="absolute w-80 h-80 rounded-full bg-gradient-radial from-purple-400 via-purple-300 to-transparent opacity-50 blur-2xl animate-neon z-0"></div>

        {/* Animated Floating Shapes */}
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

        {/* Curved Abstract Lines (SVG) */}
        <svg className="absolute w-full h-full z-10" viewBox="0 0 500 500" fill="none">
          <path
            d="M0,100 C150,200 350,0 500,100"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M0,200 C150,100 350,300 500,200"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M0,300 C120,400 380,200 500,300"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Profile Image */}
        <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full shadow-neu flex items-center justify-center overflow-hidden z-20">
          <img
            src={profile}
            alt="Profile"
            className="w-full h-full object-cover rounded-full shadow-xl"
          />
        </div>
      </motion.div>

      {/* Text content */}
      <motion.div
        className="flex-1 md:pl-12 px-4 md:px-8 flex flex-col justify-center space-y-8 max-w-xl z-10"
        data-aos="fade-left"
      >
        <div>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-xl md:text-2xl mt-6">
            Hi! I’m <strong>Aime Reambonanza Lumahang</strong>, an aspiring Virtual Assistant passionate about helping businesses grow through efficient administrative support, creative problem-solving, and tech-savvy solutions.
          </p>
        </div>

        {/* Stats Highlights with Adjusted Box Sizes and Contrast */}
        <div className="flex flex-wrap justify-center md:justify-start gap-8 mt-8">
          {stats.map((stat, index) => {
            const bgColors = [
              "bg-pink-400/80 dark:bg-pink-600/70",
              "bg-purple-400/80 dark:bg-purple-600/70",
              "bg-blue-400/80 dark:bg-blue-600/70",
            ];
            return (
              <motion.div
                key={index}
                className={`rounded-2xl shadow-lg px-6 py-4 flex flex-col items-center w-40 cursor-pointer transform transition duration-300
                            hover:-translate-y-2 hover:shadow-2xl hover:border-purple-500 hover:border-2 ${bgColors[index]}`}
                data-aos="zoom-in"
                data-aos-delay={index * 100}
                whileHover={{ scale: 1.05 }}
              >
                <div className="mb-2">{stat.icon}</div>
                <span className="text-2xl md:text-3xl font-bold text-white dark:text-white">
                  {stat.value}
                </span>
                <span className="text-white/90 dark:text-white/80 mt-1 text-sm md:text-base">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Optional CTA */}
        <a
          href="#contact"
          className="mt-8 px-10 py-5 bg-purple-600 text-white font-semibold rounded-3xl shadow-lg hover:shadow-xl hover:bg-purple-700 transition duration-300 self-center md:self-start text-lg md:text-xl"
        >
          Connect With Me
        </a>
      </motion.div>
    </section>
  );
}
