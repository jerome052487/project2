import { motion } from "framer-motion";
import { FaPaintBrush, FaPenFancy, FaChartLine, FaCalendarAlt, FaRocket, FaSearch, FaVideo, FaComments, FaGlobe } from "react-icons/fa";

export default function Skills() {
  const skills = [
    { icon: <FaPaintBrush />, title: "Content Creation & Design", description: "Graphics, videos, and brand-consistent templates (Canva, Photoshop, CapCut)" },
    { icon: <FaPenFancy />, title: "Copywriting & Captions", description: "Engaging social media & ad copy" },
    { icon: <FaChartLine />, title: "Analytics & Reporting", description: "Metrics tracking via Meta Business Suite, TikTok Analytics, Google Analytics" },
    { icon: <FaCalendarAlt />, title: "Content Scheduling & Management", description: "Buffer, Hootsuite, Later, Canva Scheduler" },
    { icon: <FaRocket />, title: "Social Media Advertising", description: "Facebook, Instagram, TikTok & LinkedIn ad campaigns" },
    { icon: <FaSearch />, title: "SEO & Hashtag Research", description: "Optimizing discoverability with keywords & tags" },
    { icon: <FaVideo />, title: "Photo & Video Editing", description: "Canva, CapCut, Adobe Photoshop, Premiere Pro" },
    { icon: <FaComments />, title: "Community Management", description: "Handling comments, DMs, and online reputation" },
    { icon: <FaGlobe />, title: "Trend Spotting & Research", description: "Viral content, trending sounds, cultural relevance" },
  ];

  return (
    <section
      id="skills"
      className="pt-24 md:pt-32 lg:pt-36 min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-100 via-purple-150 to-blue-100 dark:from-gray-850 dark:via-gray-800 dark:to-gray-900 p-6"
    >
      <motion.h2
        className="text-6xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Skills
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="relative bg-gradient-to-br from-pink-200/90 via-purple-300/80 to-blue-200/90 text-gray-900 rounded-2xl shadow-lg p-6 flex flex-col items-start cursor-pointer transform transition duration-300 hover:shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Neon hover glow */}
            <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-pink-500/25 blur-3xl opacity-0 hover:opacity-100 transition duration-500 z-0"></div>

            {/* Icon */}
            <div className="mb-4 z-10 text-gray-900 text-2xl">
              {skill.icon}
            </div>

            <h3 className="text-xl font-bold mb-2 z-10">{skill.title}</h3>
            <p className="text-gray-800 text-sm z-10">{skill.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
