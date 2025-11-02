'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const experiences = [
  {
    id: 1,
    company: "Tech Innovations Inc.",
    position: "Senior Full Stack Developer",
    dates: "2022 - Present",
    location: "San Francisco, CA",
    description: "Leading development of scalable web applications using modern technologies and mentoring junior developers.",
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "AWS"],
    achievements: [
      "Increased application performance by 40%",
      "Led a team of 5 developers",
      "Implemented CI/CD pipelines"
    ],
    type: "Full-time",
    logo: "🚀"
  },
  {
    id: 2,
    company: "Digital Solutions LLC",
    position: "Frontend Developer",
    dates: "2020 - 2022",
    location: "New York, NY",
    description: "Developed responsive web applications and collaborated with design teams to implement pixel-perfect UI/UX designs.",
    technologies: ["React", "JavaScript", "CSS3", "Redux", "Firebase"],
    achievements: [
      "Built 10+ production applications",
      "Improved load time by 60%",
      "Mentored 3 junior developers"
    ],
    type: "Full-time",
    logo: "💼"
  },
  {
    id: 3,
    company: "StartUp XYZ",
    position: "Junior Web Developer",
    dates: "2019 - 2020",
    location: "Remote",
    description: "Started my career building websites and web applications while learning modern development practices.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "PHP"],
    achievements: [
      "Developed 20+ client websites",
      "Learned agile development",
      "First professional experience"
    ],
    type: "Full-time",
    logo: "🌟"
  },
  {
    id: 4,
    company: "Freelance",
    position: "Web Developer",
    dates: "2018 - 2019",
    location: "Remote",
    description: "Worked with various clients to build custom websites and web applications while building my portfolio.",
    technologies: ["HTML5", "CSS3", "JavaScript", "WordPress", "PHP"],
    achievements: [
      "Completed 15+ projects",
      "Built client relationships",
      "Learned project management"
    ],
    type: "Freelance",
    logo: "🛠️"
  }
]

export default function Experience() {
  const [activeExp, setActiveExp] = useState(0)

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-20 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-4"
          >
            Work Experience
          </motion.h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            My journey through the world of technology and software development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Timeline Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6 text-center">Timeline</h3>
              <div className="space-y-3">
                {experiences.map((exp, index) => (
                  <motion.button
                    key={exp.id}
                    onClick={() => setActiveExp(index)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                      activeExp === index
                        ? 'bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/50 shadow-lg shadow-purple-500/20'
                        : 'bg-white/5 border border-white/5 hover:border-purple-500/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        activeExp === index ? 'bg-purple-400' : 'bg-gray-500'
                      }`} />
                      <div>
                        <p className={`font-semibold text-sm ${
                          activeExp === index ? 'text-white' : 'text-gray-400'
                        }`}>
                          {exp.company}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{exp.dates.split(' - ')[0]}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Experience Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: activeExp === index ? 1 : 0, y: activeExp === index ? 0 : 20 }}
                  transition={{ duration: 0.5 }}
                  className={`${activeExp === index ? 'block' : 'hidden'}`}
                >
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-2xl">
                        {exp.logo}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{exp.position}</h3>
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-lg text-purple-400 font-semibold">{exp.company}</span>
                          <span className="text-gray-400">•</span>
                          <span className="text-gray-300">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 md:mt-0 text-right">
                      <span className="inline-block px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-medium border border-green-500/30">
                        {exp.type}
                      </span>
                      <p className="text-lg font-semibold text-yellow-400 mt-2">{exp.dates}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-lg leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: techIndex * 0.1 }}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 border border-white/10 hover:border-purple-500/50 hover:text-purple-300 transition-all duration-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-white font-semibold mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <motion.li
                          key={achievementIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: achievementIndex * 0.1 }}
                          className="flex items-start space-x-3 text-gray-300"
                        >
                          <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-8">
                    <div className="flex justify-between text-sm text-gray-400 mb-2">
                      <span>Career Progress</span>
                      <span>{Math.round(((index + 1) / experiences.length) * 100)}%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((index + 1) / experiences.length) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-between mt-6">
              <motion.button
                onClick={() => setActiveExp(prev => Math.max(0, prev - 1))}
                disabled={activeExp === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeExp === 0
                    ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600/30 text-white hover:bg-purple-600/50 border border-purple-500/50'
                }`}
              >
                ← Previous
              </motion.button>
              
              <motion.button
                onClick={() => setActiveExp(prev => Math.min(experiences.length - 1, prev + 1))}
                disabled={activeExp === experiences.length - 1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeExp === experiences.length - 1
                    ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600/30 text-white hover:bg-purple-600/50 border border-purple-500/50'
                }`}
              >
                Next →
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}