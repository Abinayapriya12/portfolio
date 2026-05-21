import React from 'react'

function Footer() {
  return (
  <>
    <section id="contact" className="text-center md:py-10 px-10 py-16 bg-gradient-to-br from-blue-100 to-gray-200 
dark:from-gray-900 dark:to-gray-800">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <p className="mb-2">Email: priyakabinaya@gmail.com</p>
        <p className="mb-4">Phone: 8667558723</p>      
            <div className="flex justify-center gap-3 mt-4">
                 
              <a href="https://github.com/Abinayapriya12" target="_blank" rel="noopener noreferrer">
              <button className="px-4 py-2 bg-white text-black rounded-lg cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">GitHub</button>
              </a>
              <a href="https://www.linkedin.com/in/abinayapriya-k-92a7422a4?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer">
             <button className="px-4 py-2 bg-white text-black rounded-lg cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            LinkedIn
          </button></a>
            </div>
      </section>
  </>
  )
}

export default Footer