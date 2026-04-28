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
          <button className="px-4 py-2 bg-white text-black rounded-lg cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            GitHub
          </button>
          <button className="px-4 py-2 bg-white text-black rounded-lg cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            LinkedIn
          </button>
        </div>
      </section>
  </>
  )
}

export default Footer