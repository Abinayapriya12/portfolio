import React, { useState, useEffect, useRef } from 'react';
import { motion } from "framer-motion";

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skills = [
    {
      name: "HTML",
      percent: 90,
      color: "#E34F26",
      icon: "https://images.seeklogo.com/logo-png/20/2/html5-logo-png_seeklogo-206834.png",
      description: "Semantic HTML5, Accessibility"
    },{
      name: "CSS",
      percent: 85,
      color: "#1572B6",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      description: "Flexbox, Grid, Animations"
    },{
      name: "JavaScript",
      percent: 80,
      color: "#F7DF1E",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      description: "ES6+, Async, DOM"
    },{
      name: "React",
      percent: 75,
      color: "#61DAFB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description: "Hooks, Context, Router"
    },
    {
      name: "Mongodb",
      percent: 60,
      color: "#306D29",
      icon: "https://icon.icepanel.io/Technology/svg/MongoDB.svg",
      description: "Hooks, Context, Router"
    },];

  const otherTechnologies =[
    {
      name: "Tailwind CSS",
      icon: "https://static.cdnlogo.com/logos/t/42/tailwind-css_thumb.png",
      color: "#06B6D4",
      description: "Utility-first CSS framework"
    },
    {
      name: "Bootstrap",
      icon: "https://miro.medium.com/v2/resize:fit:384/1*F5EXvmYqWIYVlujefbaS-Q.png",
      color: "#7952B3",
      description: "Responsive UI framework"
    },
    {
      name: "GitHub",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      color: "#181717",
      description: "Version control & collaboration"
    },
    {
      name: "TypeScript",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      color: "#3178C6",
      description: "Typed JavaScript"
    },
  ];

  const scrollingTechnologies = [...otherTechnologies, ...otherTechnologies, ...otherTechnologies];
  const radius = 40;
  const circumference = 2 * Math.PI * radius;   //pi=3.14

   useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();}
      },
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <section
      ref={sectionRef}
      id="skills"
      className="px-6 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">

      {/* Title Section */}
      <div className="text-center mb-12 relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"  >
          Skills
        </motion.h2>

        <motion.div
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />

        <motion.p
          className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}>
          Mastery in modern web technologies with hands-on experience
        </motion.p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-20 relative z-10">
        {skills.map((skill, i) => {
          const strokeValue =
            (isVisible ? skill.percent : 0) / 100 * circumference;

          return (
            <motion.div
              key={i}
              className="flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden"             >
              {/* Icon */}
              <motion.div className="text-5xl mb-3">
                <img src={skill.icon} className="w-12 h-12" />
              </motion.div>
              
              {/* Progress Circle */}
              <div className="relative w-28 h-28 mb-4">
                <svg className="w-28 h-28 -rotate-90">
                  <circle cx="56" cy="56" r={radius} stroke="currentColor" strokeWidth="8" fill="none"className="text-gray-200 dark:text-gray-700"/>
                  <motion.circle
                    cx="56"cy="56"
                     r={radius}
                      stroke={skill.color} 
                      strokeWidth="8" 
                      fill="none" 
                      strokeLinecap="round" 
                      strokeDasharray={circumference} 
                      initial={{ strokeDashoffset: circumference }}
                    animate={{
                      strokeDashoffset: circumference - strokeValue,
                    }}
                    transition={{ duration: 1.5, ease: "easeOut"}}/>
                </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-bold text-xl text-gray-800 dark:text-white">
                    {isVisible ? skill.percent : 0}%
                  </span>
                </div>
              </div>

              <p className="font-bold text-lg mb-2 text-gray-800 dark:text-white">
                {skill.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                {skill.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Other Technologies */}
      <motion.h3 className="text-2xl text-center font-bold mb-6 text-gray-800 dark:text-white">
        Other Technologies
      </motion.h3>

      <motion.div
        className="flex gap-4 py-4"
        animate={{ x: [0, -100 * (scrollingTechnologies.length / 2)] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      style={{ width: `${scrollingTechnologies.length * 200}px` }} 
      >
        {scrollingTechnologies.map((tech, idx) => (
          <motion.div
            key={idx}
            className="flex items-center gap-3 px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-md">
            <img src={tech.icon} className="w-6 h-6" />
            <span className="font-semibold">{tech.name}</span>
          </motion.div>
        ))}
          </motion.div>
      </section>
  );
}

export default Skills;