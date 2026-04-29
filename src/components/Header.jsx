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
       <nav className="flex justify-between items-center px-3 sm:px-4 py-1.5 sm:py-2 sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm">
  <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Abinaya's<span className="text-gray-800 dark:text-white text-sm sm:text-base">Portfolio</span>
  </h1>
  <div className="flex space-x-2 sm:space-x-4 items-center">
    <a href="#about" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 ">About</a>
    <a href="#skills" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 ">Skills</a>
    <a href="#projects" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 ">Projects</a>
    <a href="#contact" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 ">Contact</a>
    <button onClick={toggleTheme} className="p-1 rounded-full">
      {darkMode ? <Sun size={14} /> : <Moon size={14} />}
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
          <motion.h3
            variants={textVariants}
            className="text-3xl md:text-6xl font-extrabold mb-4"
          >
            <motion.span 
  animate={gradientShift}
  className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent sm:leading-normal">
  Hi, I'm Abinayapriya K
</motion.span>
          </motion.h3>

          <motion.div variants={textVariants}>
            <motion.p
              animate={pulseAnimation}
              className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mt-2 font-semibold inline-flex items-center gap-1 flex-wrap">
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
            className="mt-8 flex gap-2 justify-center md:justify-center md:flex-wrap sm:flex-wrap"
>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="relative px-3 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg overflow-hidden group cursor-pointer"
            >
              <motion.span 
                className="absolute bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-45"
                variants={buttonShine}
                whileHover="hover"
              />
              <span className="relative z-10">✨ Explore Work</span>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-3 py-2 rounded-full border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300 cursor-pointer md:p-2 "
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