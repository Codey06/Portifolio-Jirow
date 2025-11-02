'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black to-gray-900 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <p className="text-gray-400 text-lg">Get to know me better</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
              <div className="text-white space-y-4">
                <p className="text-lg leading-relaxed">
                  Hello! I'm <span className="text-cyan-400 font-semibold">John Doe</span>, a passionate full-stack developer with over 3 years of experience creating digital solutions that make a difference.
                </p>
                <p className="text-lg leading-relaxed">
                  I specialize in modern web technologies like React, Next.js, and Node.js. I love turning complex problems into simple, beautiful designs.
                </p>
                <p className="text-lg leading-relaxed">
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "3+", text: "Years Experience" },
              { number: "50+", text: "Projects Completed" },
              { number: "20+", text: "Happy Clients" },
              { number: "10+", text: "Technologies" },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 text-center border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {item.number}
                </div>
                <div className="text-gray-400 text-sm mt-2">{item.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}