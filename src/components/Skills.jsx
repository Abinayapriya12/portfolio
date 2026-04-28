import React, { useState, useEffect, useRef } from 'react';
import { motion } from "framer-motion";

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skills = [
    { name: "HTML", percent: 90, color: "#E34F26", icon: "🌐", description: "Semantic HTML5, Accessibility" },
    { name: "CSS", percent: 85, color: "#1572B6", icon: "🎨", description: "Flexbox, Grid, Animations" },
    { name: "JavaScript", percent: 80, color: "#F7DF1E", icon: "⚡", description: "ES6+, Async, DOM" },
    { name: "React", percent: 75, color: "#61DAFB", icon: "⚛️", description: "Hooks, Context, Router" },
  ];

  const otherTechnologies = [
    { name: "Tailwind CSS", icon: "🎨", color: "#06B6D4"},
    { name: "Bootstrap", icon: "🚀", color: "#7952B3"},
    { name: "GitHub", icon: "🐙", color: "#181717"},
    { name: "TypeScript", icon: "📘", color: "#3178C6"},
   
  ];

  const scrollingTechnologies = [...otherTechnologies, ...otherTechnologies, ...otherTechnologies];

  const radius = 40;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="px-6 md:py-16 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0
            }}
            animate={{
              y: [null, -100, -200],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Title Section */}
      <div className="text-center mb-12 relative z-10">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
          initial={{ y: -30, opacity: 0 }}
          animate={isVisible ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>
        <motion.div 
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"
          initial={{ width: 0 }}
          animate={isVisible ? { width: 96 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        />
        <motion.p 
          className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Mastery in modern web technologies with hands-on experience
        </motion.p>
      </div>

      {/* Main Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20 relative z-10">
        {skills.map((skill, i) => {
          const strokeValue = (isVisible ? skill.percent : 0) / 100 * circumference;
          
          return (
            <motion.div
              key={i}
              className="group relative flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-45"
                initial={{ x: '-100%' }}
                whileHover={{ x: '200%' }}
                transition={{ duration: 0.8 }}
              />
              
              <motion.div 
                className="text-5xl mb-3"
                animate={{ 
                  scale: isVisible ? [1, 1.1, 1] : 1,
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  repeatDelay: 3,
                  delay: i * 0.2
                }}
              >
                {skill.icon}
              </motion.div>

              <div className="relative w-28 h-28 mb-4">
                <svg className="w-28 h-28 -rotate-90">
                  <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" fill="none" className="text-gray-200 dark:text-gray-700" />
                  <motion.circle
                    cx="56"
                    cy="56"
                    r={radius}
                    stroke={skill.color}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: circumference - strokeValue }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                  />
                </svg>
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={isVisible ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                >
                  <span className="font-bold text-xl text-gray-800 dark:text-white">
                    {isVisible ? skill.percent : 0}%
                  </span>
                </motion.div>
              </div>

              <motion.p 
                className="font-bold text-lg mb-2 text-gray-800 dark:text-white"
                whileHover={{ scale: 1.05 }}
              >
                {skill.name}
              </motion.p>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">{skill.description}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        className="mt-16 text-center relative z-10"
        initial={{ opacity: 0, y: 50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.h3 
          className="text-2xl md:text-3xl font-bold mb-2 text-gray-800 dark:text-white"
          whileHover={{ scale: 1.02 }}
        >
          Other Technologies
        </motion.h3>
        <motion.div 
          className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"
          initial={{ width: 0 }}
          animate={isVisible ? { width: 80 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        />
        
        {/* Single Horizontal Scrolling Container */}
        <div className="relative overflow-hidden w-full py-6">
          {/* Gradient overlays for fade effect on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-gray-900 dark:via-gray-900/80 z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-gray-900 dark:via-gray-900/80 z-10 pointer-events-none"></div>
          
          {/* Animated Scroll Row - Right to Left */}
          <motion.div 
            className="flex gap-4 py-4"
            animate={{
              x: [0, -100 * (scrollingTechnologies.length / 2)]
            }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop"
            }}
            style={{ width: `${scrollingTechnologies.length * 200}px` }}
          >
            {scrollingTechnologies.map((tech, idx) => (
              <motion.div
                key={`scroll-${idx}`}
                className="group relative flex-shrink-0"
                whileHover={{ 
                  scale: 1.1, 
                  y: -8,
                  transition: { type: "spring", stiffness: 400 }
                }}
              >
                <motion.div 
                  className="px-6 py-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-default border border-gray-200 dark:border-gray-600"
             
                >
                  <div className="flex items-center gap-3">
                    {/* Animated Icon */}
                    <motion.span 
                      className="text-2xl"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: idx * 0.1
                      }}
                      whileHover={{
                        rotate: 360,
                        scale: 1.3,
                        transition: { duration: 0.4 }
                      }}
                    >
                      {tech.icon}
                    </motion.span>
                    
                    {/* Technology Name */}
                    <motion.span 
                      className="font-semibold text-gray-700 dark:text-gray-200 whitespace-nowrap"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech.name}
                    </motion.span>

                    {/* Tooltip/Popup on hover */}
                    <motion.div
                      className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20 shadow-lg"
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {tech.description}
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Glow effect on hover */}
                <motion.div 
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle, ${tech.color}60, transparent)`,
                    filter: 'blur(12px)',
                    zIndex: -1
                  }}
                  whileHover={{ scale: 1.05 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;