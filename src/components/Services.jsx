import { motion } from "framer-motion";
import service1 from "../assets/service1.jpg";
import service2 from "../assets/service2.jpg";
import service3 from "../assets/service3.jpg";
import service4 from "../assets/service4.jpg";

export default function Services() {
  const categories = [
    {
      title: "Content & Design",
      image: service1,
      services: [
        "Content Creation – Designing graphics, videos, and posts that match brand voice",
        "Photo & Video Editing – Using Canva, CapCut, Adobe Photoshop, or Premiere Pro",
        "Basic Graphic Design – Creating brand-consistent layouts and templates",
      ],
    },
    {
      title: "Writing & Copy",
      image: service2,
      services: [
        "Copywriting – Writing engaging, concise, and persuasive captions or ad copy",
        "Ad Copy & Scripts – Crafting marketing copy for ads and campaigns",
      ],
    },
    {
      title: "Marketing & Advertising",
      image: service3,
      services: [
        "Social Media Advertising – Running Facebook, Instagram, TikTok, and LinkedIn ad campaigns",
        "Hashtag Research & SEO – Optimizing discoverability through relevant keywords and tags",
        "Trend Spotting – Identifying viral content formats, trending sounds, and cultural moments",
      ],
    },
    {
      title: "Management & Analytics",
      image: service4,
      services: [
        "Analytics & Reporting – Tracking metrics (reach, engagement, CTR, conversions) using platforms like Meta Business Suite, TikTok Analytics, or Google Analytics",
        "Content Scheduling & Management – Using tools like Buffer, Hootsuite, Later, Canva Scheduler",
        "Community Management – Responding to messages, comments, and managing online reputation",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="pt-24 md:pt-32 lg:pt-36 min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-100 via-pink-50 to-blue-100 dark:from-gray-900 dark:via-gray-850 dark:to-gray-800 p-6"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Services
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl w-full">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            className="bg-purple-200 dark:bg-purple-700 rounded-2xl shadow-lg p-4 flex flex-col items-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Service Image */}
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-32 object-cover rounded-t-2xl mb-4"
            />

            {/* Category Title */}
            <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white text-center">
              {category.title}
            </h3>

            {/* Services List */}
            <ul className="list-disc list-inside space-y-2 text-gray-800 dark:text-gray-200 text-sm">
              {category.services.map((service, i) => (
                <li key={i}>{service}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
