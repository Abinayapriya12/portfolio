import React from 'react'
import { motion } from "framer-motion";
import { Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

function Header() {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  // Hero section animation variants
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };
  const gradientShift = {
    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "linear"
    }
  };

  const buttonShine = {
    initial: { x: "-100%" },
    hover: {
      x: "200%",
      transition: { duration: 0.6, ease: "easeInOut" }
    }
  };

  const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatDelay: 3
    }
  };
  return (
    <>
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Abinaya's<span className="text-gray-800 dark:text-white">Portfolio</span>
        </h1>
        <div className="flex space-x-6 items-center">         
          <a href="#about" className="nav-link text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition hover:text-lg dark:hover:text-blue-600 dark:hover:text-lg">About</a>
          <a href="#skills" className="nav-link text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition hover:text-lg dark:hover:text-blue-600 dark:hover:text-lg">Skills</a>
          <a href="#projects" className="nav-link text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition hover:text-lg dark:hover:text-blue-600 dark:hover:text-lg">Projects</a>
          <a href="#contact" className="nav-link text-gray-700 dark:text-gray-200 font-medium hover:text-blue-600 transition hover:text-lg dark:hover:text-blue-600 dark:hover:text-lg">Contact</a>          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:scale-110 transition duration-300"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>              
        </div> 
      </nav>

      <motion.section 
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        className="hero flex-col md:flex-row items-center justify-between px-6 md:px-10 py-16 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-black dark:to-gray-900 relative"
      >              
        {/* Hero Content */}
        <div className="relative z-10 text-center">
          <motion.h1
            variants={textVariants}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            <motion.span 
              animate={gradientShift}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent inline-block bg-[length:200%]"
            >
              Hi, I'm Abinayapriya K
            </motion.span>
          </motion.h1>

          <motion.div variants={textVariants}>
            <motion.p
              animate={pulseAnimation}
              className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mt-2 font-semibold inline-flex items-center gap-1 flex-wrap"
            >
              Frontend Developer | React Enthusiast
            </motion.p>
          </motion.div>

          <motion.p
            variants={textVariants}
            className="text-gray-500 dark:text-gray-400 mt-4 text-lg max-w-xl mx-auto"
          >
            Crafting immersive, responsive web experiences with modern UI/UX and smooth animations.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={textVariants}
            className="mt-8 flex gap-5 justify-center md:justify-center"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="relative px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg overflow-hidden group cursor-pointer"
            >
              <motion.span 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-45"
                variants={buttonShine}
                initial="initial"
                whileHover="hover"
              />
              <span className="relative z-10">✨ Explore Work</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-6 py-3 rounded-full border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 cursor-pointer"
            >
              📧 Contact
            </motion.a>
          </motion.div>
        </div>
      </motion.section>
    </>
  )
}

export default Header