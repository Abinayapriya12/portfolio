import { FaDownload } from "react-icons/fa";
import { FaEye } from "react-icons/fa";
import { motion } from "framer-motion";

function Resume() {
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
    <>
    <div className="md:px-6 py-16">
      <div className="text-center mb-12 relative z-10">
        <motion.h2
          variants={titleVariants}
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Resume
        </motion.h2>
        <motion.div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto"
        >
          Professional services to bring your ideas to life
        </motion.p>
      </div>

      <div className="max-w-2xl mx-auto px-4  sm:px-6 lg:px-8">
        <div className="rounded-2xl shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl bg-white dark:bg-gray-800 pb-1">
          <div className="flex text-center justify-center pt-4 ">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="50" 
              height="50" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="text-gray-600 dark:text-gray-400"
            >
              <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/>
              <path d="M14 2v5a1 1 0 0 0 1 1h5"/>
              <path d="M10 9H8"/>
              <path d="M16 13H8"/>
              <path d="M16 17H8"/>
            </svg>
          </div>
          
          <h2 className="text-xl font-medium text-center mt-4 dark:text-white">
            Download My Resume
          </h2>
          
          <p className="mt-4 text-center px-6 dark:text-gray-300">
            View or download my complete resume with detailed information about my experience, skills and projects.
          </p>
          
          <div className="flex gap-4 justify-center mt-6 mb-6">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-500 text-white hover:bg-gray-900 transition duration-300">
                <FaEye /> View
              </button>
            </a>
           <a href="/resume.pdf" download="Abinaya-Resume.pdf"> 
              <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition duration-300">
                <FaDownload /> Download
              </button>
           </a> 
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default Resume;