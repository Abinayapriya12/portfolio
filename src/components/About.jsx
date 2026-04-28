import React from 'react'
import { motion } from "framer-motion";

function About() {
  const fadeInUp = {
    hidden: { opacity: 0,
               y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6,
                    ease: "easeOut" }
    }
  };

  const fadeInLeft = {
    hidden: { opacity: 0, 
             x: -80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, 
        ease: "easeOut" }
    }
  };

  return (
    <section className="px-10 py-16 bg-gradient-to-br from-blue-100 to-gray-200 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>
        
        <motion.div      
          className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6" />
        
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-800 dark:text-gray-200 text-lg leading-relaxed mt-4"
        >
          I am{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            Abinayapriya K
          </span>
          , a passionate and creative web developer who enjoys building modern,
          responsive, and user-friendly websites. I love turning ideas into
          interactive digital experiences.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-gray-800 dark:text-gray-200 text-lg leading-relaxed mt-4"
        >
          I work with{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            HTML, CSS, JavaScript, React, and Tailwind CSS
          </span>{" "}
          to create clean and efficient designs. I am always eager to learn and
          stay updated with modern web trends.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-gray-800 dark:text-gray-200 text-lg leading-relaxed mt-4"
        >
          I enjoy solving problems, experimenting with UI/UX design, and
          building projects that are both functional and visually appealing.
        </motion.p>
      </div>
    </section>
  )
}

export default About