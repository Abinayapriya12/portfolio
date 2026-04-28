import React from 'react';
import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      id: 1,
      title: "Frontend Developer Intern (Self Projects)",
      period: "Jan 2026 – Apr 2026",
      description: [
        "Developed responsive web applications using React, HTML, CSS, and JavaScript",
        "Built reusable UI components and modern interfaces",
        "Designed layouts using Flexbox and CSS Grid",
        "Styled applications using Tailwind CSS and bootstrap",
        "Used GitHub for version control"
      ],
      technologies: ["React", "HTML", "CSS", "JavaScript", "Tailwind CSS","Bootstrap", "GitHub"],
      icon: "💻"
    }
  ];

  return (
    <section id="experience" className="px-6 md:px-16 py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      
      {/* Title */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Work <span className="text-blue-500">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
      </div>

      {/* Experience Card */}
      <div className="max-w-4xl mx-auto">
        {experiences.map((exp) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div className="flex items-center gap-3 mb-3 md:mb-0">
                <span className="text-3xl">{exp.icon}</span>
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">
                  {exp.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <span>📅</span>
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Description List */}
            <ul className="space-y-2 mb-6">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600 dark:text-gray-300">
                  <span className="text-blue-500">▹</span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;