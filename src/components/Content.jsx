import React from 'react';
import { motion } from "framer-motion";

function Content() {
  const services = [
    {
      title: "Frontend Web Development",
      desc: "Building modern, fast, and interactive websites using latest technologies.",
      icon: "💻",
      color: "#3B82F6",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Responsive Website Design",
      desc: "Creating websites that work smoothly on mobile, tablet, and desktop devices.",
      icon: "📱",
      color: "#10B981",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "UI Implementation using React",
      desc: "Developing clean and reusable UI components using React framework.",
      icon: "⚛️",
      color: "#61DAFB",
      gradient: "from-cyan-400 to-blue-500"},
    {
      title: "Website Maintenance & Bug Fixing",
      desc: "Fixing issues and keeping your website updated and running smoothly.",
      icon: "🛠️",
      color: "#F59E0B",
      gradient: "from-amber-500 to-orange-500"},];

  // Animation variants
   const titleVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 10,
        duration: 0.6,
      },
    },
  }; 

  return (
    <section className="px-6 md:px-10 py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 overflow-hidden relative">
      {/* Title Section */}
      <div className="text-center mb-12 relative z-10">
        <motion.h2
          variants={titleVariants}
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
       Services
        </motion.h2>
        <motion.div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"/>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">  Professional services to bring your ideas to life </motion.p>
      </div>

      {/* Services Grid */}
      <motion.div

        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto relative z-10">
        {services.map((service, i) => (
          <motion.div     
          key={i}       
            className="group relative p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer"
          >
            {/* Glow Effect on Hover */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 "
              style={{
                background: `radial-gradient(circle at 50% 50%, ${service.color}20, transparent)`,
                borderRadius: '1rem',
              }}/>

            {/* Icon with Multiple Animations */}
              <motion.div className="text-2xl"
               animate={{
                rotate: [0, 1],}}
                 transition={{
               duration: 3,
                 repeat: Infinity,
                  repeatDelay:1
                  }}>
                     {service.icon} </motion.div>
          {/* Title with Gradient on Hover */}
            <motion.h3
              className="text-xl font-bold mb-3 text-gray-800 dark:text-white relative z-10 ">
              {service.title}
            </motion.h3>

            {/* Description */}
            <motion.p
              className="text-gray-600 dark:text-gray-300 text-sm relative z-10"
              whileHover={{ x: 25}}
              transition={{ duration: 0.2 }}>
              {service.desc}
            </motion.p>
          </motion.div>
        ))}
      </motion.div>     
    </section>
  );
}

export default Content; 