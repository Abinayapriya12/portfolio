import React from 'react'
import todoImg from "../assets/image/todo.jpg";
import calcImg from "../assets/image/calculator.jpg";
import DashImg from "../assets/image/dashboard.jpg";
import { motion } from 'framer-motion';
function Projects() {
    
  const projects = [
    {
      title: "To-Do List App",
      desc: "Task manager with add/delete features using React",
      link: "https://github.com/Abinayapriya12/React-Todolist.git",
      image: todoImg
    },
    {
      title: "Calculator App",
      desc: "Performs basic arithmetic operations",
      link: "https://github.com/Abinayapriya12/React-calculator.git",
      image: calcImg

    },
    {
      title: "Dashboard",
      desc: "Interactive dashboard UI with stats and charts",
      link: "https://github.com/Abinayapriya12/Frontend-projects.git",
      image: DashImg
      

    },
  ];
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
        <section id="projects" className="px-6 py-16 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      
        <div className="text-center mb-12 relative z-10">
              <motion.h2
                 variants={titleVariants}
                whileInView="visible"
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
              >
             Projects
              </motion.h2>
              <motion.div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"/>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">  Professional services to bring your ideas to life </motion.p>
            </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          
          <div key={i} className="relative group p-5 rounded-2xl shadow-md overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-gray-800">
  <img
    src={project.image}
    alt={project.title}
    className="w-full h-40 object-cover rounded-lg mb-3"
  />

            {/* Normal Content */}
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300 rounded-2xl p-4 text-center">
                 <p className="text-white mb-4 text-sm">{project.desc}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">

                <button className="px-5 py-2 bg-white text-black font-semibold rounded-lg hover:scale-105 transition"> View Project</button>
              </a>

            </div>

          </div>

        ))}
      </div>
    </section>

  )
}

export default Projects