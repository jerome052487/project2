import { motion } from "framer-motion";
import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";

export default function Projects() {
  const projects = [
    {
      image: project1,
      title: "Project 1",
      description: "A creative project showcasing my skills in graphic design and marketing strategies, including visually engaging content and brand-consistent graphics.",
    },
    {
      image: project2,
      title: "Project 2",
      description: "A marketing-focused project demonstrating effective content creation, audience engagement, and promotional design work.",
    },
    {
      image: project3,
      title: "Project 3",
      description: "An integrated design and marketing project emphasizing creative visuals, social media graphics, and strategic content planning.",
    },
  ];

  return (
    <section
      id="projects"
      className="pt-14 md:pt-32 lg:pt-36 min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6"
    >
      <motion.h2
        className="text-7xl md:text-8xl font-extrabold text-gray-900 dark:text-white mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-white/80 dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex flex-col cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4 flex flex-col items-start">
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                {project.title}
              </h3>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
