import React from 'react'
import { motion } from "framer-motion";
import { Sun, Moon, Menu} from 'lucide-react';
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
        delayChildren: 0.2 } }
  };
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 60, damping: 15 }}};

  const pulseAnimation = {
    scale: [1, 1.05, 1,],
    transition: {
      duration: 0.5,
      repeat: Infinity,
      repeatDelay:0.5
    }};

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 dark:bg-black/80 shadow-md">
        <div className="flex justify-between items-center px-3 sm:px-4 py-1.5 sm:py-2">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Abinaya's<span className="text-gray-800 dark:text-white text-sm sm:text-base">Portfolio</span>
          </h1>
          
          {/* Desktop Menu */}
          <div className="hidden sm:flex space-x-2 sm:space-x-4 items-center">
            <a href="#about" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600">About</a>
            <a href="#skills" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600">Skills</a>
            <a href="#projects" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600">Projects</a>
            <a href="#contact" className="nav-link text-xs sm:text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600">Contact</a>
            <button onClick={toggleTheme} className="p-1 rounded-full">
              {darkMode ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className=" flex sm:hidden items-center space-x-2 ">
            <button onClick={() => setToggleMenu(!toggleMenu)} className="p-1 rounded-full">
              {toggleMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
            
            <button onClick={toggleTheme} className="p-1 rounded-full">
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {toggleMenu && (
          <motion.div 
            className="sm:hidden flex flex-col items-center space-y-3 py-4 bg-white/95 dark:bg-black/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-700"
          >
            <a 
              href="#about" 
              onClick={() => setToggleMenu(false)}
              className="nav-link text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 py-1"
            >
              About
            </a>
            <a 
              href="#skills" 
              onClick={() => setToggleMenu(false)}
              className="nav-link text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 py-1"
            >
              Skills
            </a>
            <a 
              href="#projects" 
              onClick={() => setToggleMenu(false)}
              className="nav-link text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 py-1"
            >
              Projects
            </a>
            <a 
              href="#contact" 
              onClick={() => setToggleMenu(false)}
              className="nav-link text-sm font-medium hover:text-blue-600 dark:hover:text-blue-600 py-1"
            >
              Contact
            </a>
          </motion.div>
        )}
      </nav>

      <motion.section 
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
    className="hero flex flex-col items-center justify-center px-6 md:px-10 py-16"
      >              
        {/* Hero Content */}
        <div className="text-center">
          <motion.h3
            variants={textVariants}
            className="text-3xl md:text-6xl font-extrabold mb-4"
          >
            <motion.span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Hi, I'm Abinayapriya K</motion.span>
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
            className="text-gray-500 dark:text-gray-400 mt-4 text-lg max-w-xl mx-auto">
            Crafting immersive, responsive web experiences with modern UI/UX and smooth animations.
          </motion.p>         
        </div>
      </motion.section>
    </>
  )
}

export default Header