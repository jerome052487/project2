import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="pt-24 md:pt-32 lg:pt-36 min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-200 via-purple-200 to-blue-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6"
    >
      <motion.h2
        className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-12"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Contact Me
      </motion.h2>

      <motion.div
        className="w-full max-w-6xl flex flex-col lg:flex-row gap-10"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Sidebar with contact info */}
        <div className="flex-1 bg-white/90 dark:bg-gray-800 rounded-2xl shadow-lg p-8 flex flex-col gap-6 justify-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Get in Touch
          </h3>
          <p className="text-gray-700 dark:text-gray-300">
            Feel free to reach out for collaborations or just a friendly hello!
          </p>
          <div className="space-y-3 text-gray-800 dark:text-gray-200">
            <p>
              <strong>Email:</strong> <a href="aimereambonanza@gmail.com" className="underline">aimereambonanza@gmail.com</a>
            </p>
            <p>
              <strong>Phone:</strong> <a href="0997 206 4204" className="underline">0997 206 4204</a>
            </p>
            <p>
              <strong>LinkedIn:</strong> <a href="#" className="underline">linkedin.com/in/yourprofile</a>
            </p>
            <p>
              <strong>Facebook:</strong> <a href="#" className="underline">facebook.com/yourprofile</a>
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="flex-1 bg-white/90 dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-purple-500 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-purple-500 transition"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:focus:ring-purple-500 transition"
            />
            <button
              type="submit"
              className="mt-4 px-6 py-3 bg-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:bg-pink-600 dark:bg-purple-600 dark:hover:bg-purple-700 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
