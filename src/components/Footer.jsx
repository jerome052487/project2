export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-400 py-8 text-center mt-16">
      <p className="text-sm md:text-base">
        © {new Date().getFullYear()} Aime Reambonanza Lumahang. All rights reserved.
      </p>
      <div className="flex justify-center gap-6 mt-4">
        <a href="https://facebook.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
          Facebook
        </a>
        <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
          Twitter
        </a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
          LinkedIn
        </a>
        <a href="https://github.com/yourprofile" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">
          GitHub
        </a>
      </div>
    </footer>
  );
}
