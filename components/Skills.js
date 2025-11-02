'use client'

import { motion } from 'framer-motion'

const skills = [
  { name: "JavaScript", level: 90, color: "from-yellow-400 to-yellow-600" },
  { name: "React", level: 85, color: "from-blue-400 to-blue-600" },
  { name: "Next.js", level: 80, color: "from-white to-gray-400" },
  { name: "Node.js", level: 75, color: "from-green-400 to-green-600" },
  { name: "TypeScript", level: 70, color: "from-blue-500 to-blue-700" },
  { name: "Tailwind", level: 85, color: "from-cyan-400 to-cyan-600" },
]

export default function Skills() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 to-black py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-400 text-lg">Technologies I work with</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-white font-semibold">{skill.name}</span>
                <span className="text-purple-400 font-bold">{skill.level}%</span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className={`h-3 rounded-full bg-gradient-to-r ${skill.color} shadow-lg`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack icons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {['React', 'NextJS', 'TypeScript', 'NodeJS', 'MongoDB', 'Tailwind', 'Git'].map((tech) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.2, y: -5 }}
                className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300"
              >
                <span className="text-white font-semibold text-sm">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}