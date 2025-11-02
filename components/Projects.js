'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, EyeIcon } from '@heroicons/react/24/outline'

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with modern features like real-time inventory, payment processing, and admin dashboard.",
    longDescription: "Built with Next.js and Node.js, this platform handles thousands of products with seamless user experience. Features include user authentication, shopping cart, wishlist, and order tracking.",
    image: "/projects/ecommerce.jpg",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe", "Tailwind"],
    liveUrl: "https://ecommerce-demo.com",
    githubUrl: "https://github.com/username/ecommerce",
    category: "Full Stack",
    status: "Completed",
    features: ["User Authentication", "Payment Processing", "Admin Dashboard", "Real-time Updates"],
    year: "2024"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management application with drag-and-drop functionality and real-time collaboration.",
    longDescription: "A Trello-like application that allows teams to manage projects efficiently. Features include real-time updates, file attachments, comments, and progress tracking.",
    image: "/projects/taskapp.jpg",
    technologies: ["React", "Firebase", "Material-UI", "Node.js", "WebSockets"],
    liveUrl: "https://taskapp-demo.com",
    githubUrl: "https://github.com/username/taskapp",
    category: "Frontend",
    status: "Completed",
    features: ["Drag & Drop", "Real-time Chat", "File Upload", "Team Collaboration"],
    year: "2023"
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Beautiful weather application with location-based forecasts, charts, and severe weather alerts.",
    longDescription: "Features interactive maps, detailed weather charts, and personalized recommendations based on weather conditions. Includes PWA functionality for mobile use.",
    image: "/projects/weather.jpg",
    technologies: ["Vue.js", "Chart.js", "API Integration", "PWA", "CSS3"],
    liveUrl: "https://weather-demo.com",
    githubUrl: "https://github.com/username/weather",
    category: "Frontend",
    status: "Completed",
    features: ["Interactive Maps", "Weather Charts", "PWA", "Location Services"],
    year: "2023"
  },
  {
    id: 4,
    title: "Social Media Analytics",
    description: "Comprehensive analytics platform for social media managers with real-time insights and reporting.",
    longDescription: "Aggregates data from multiple social platforms and provides actionable insights. Features include automated reporting, competitor analysis, and engagement metrics.",
    image: "/projects/analytics.jpg",
    technologies: ["Python", "Django", "React", "PostgreSQL", "D3.js", "Redis"],
    liveUrl: "https://analytics-demo.com",
    githubUrl: "https://github.com/username/analytics",
    category: "Full Stack",
    status: "In Progress",
    features: ["Real-time Analytics", "Automated Reports", "Multi-platform", "Data Visualization"],
    year: "2024"
  },
  {
    id: 5,
    title: "Fitness Tracking App",
    description: "Mobile-first fitness application with workout plans, progress tracking, and social features.",
    longDescription: "Includes personalized workout plans, nutrition tracking, and social challenges. Features video demonstrations and AI-powered recommendations.",
    image: "/projects/fitness.jpg",
    technologies: ["React Native", "Node.js", "MongoDB", "AWS", "TensorFlow"],
    liveUrl: "https://fitness-demo.com",
    githubUrl: "https://github.com/username/fitness",
    category: "Mobile",
    status: "Completed",
    features: ["Workout Plans", "Progress Tracking", "Social Features", "AI Recommendations"],
    year: "2023"
  },
  {
    id: 6,
    title: "AI Content Generator",
    description: "AI-powered content creation tool that helps writers generate ideas and improve their content.",
    longDescription: "Uses advanced NLP models to assist with content creation. Features include plagiarism detection, SEO optimization, and tone analysis.",
    image: "/projects/ai-content.jpg",
    technologies: ["Next.js", "OpenAI API", "Python", "FastAPI", "PostgreSQL"],
    liveUrl: "https://ai-content-demo.com",
    githubUrl: "https://github.com/username/ai-content",
    category: "AI/ML",
    status: "Completed",
    features: ["AI Writing", "SEO Optimization", "Plagiarism Check", "Tone Analysis"],
    year: "2024"
  }
]

const categories = ["All", "Full Stack", "Frontend", "Mobile", "AI/ML"]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 py-20 px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 left-1/4 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl"></div>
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
            className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4"
          >
            Featured Projects
          </motion.h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            A collection of my recent work and personal projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25 border-transparent'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-cyan-500/50 hover:text-cyan-300'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Card */}
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-all duration-500 h-full flex flex-col">
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.status === "Completed" 
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {project.status}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white text-sm font-semibold">{project.year}</span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white/10 rounded text-xs text-gray-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-white/10 rounded text-xs text-gray-500 border border-white/10">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between items-center pt-4 border-t border-white/10">
                    <div className="flex gap-3">
                      <motion.a
                        href={project.liveUrl}
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white/10 rounded-lg hover:bg-cyan-500/20 transition-all duration-300 group/link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <EyeIcon className="w-4 h-4 text-gray-400 group-hover/link:text-cyan-400" />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        onClick={(e) => e.stopPropagation()}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-white/10 rounded-lg hover:bg-purple-500/20 transition-all duration-300 group/link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <CodeBracketIcon className="w-4 h-4 text-gray-400 group-hover/link:text-purple-400" />
                      </motion.a>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-white/10 rounded-lg text-sm text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 flex items-center gap-2"
                    >
                      View Details
                      <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">No projects found</h3>
            <p className="text-gray-400">Try selecting a different category</p>
          </motion.div>
        )}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10"
          >
            <div className="p-8">
              {/* Modal Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                  <div className="flex gap-4 text-sm text-gray-400">
                    <span>{selectedProject.category}</span>
                    <span>•</span>
                    <span>{selectedProject.year}</span>
                    <span>•</span>
                    <span className={selectedProject.status === "Completed" ? "text-green-400" : "text-yellow-400"}>
                      {selectedProject.status}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-300"
                >
                  <span className="text-2xl text-gray-400 hover:text-white">×</span>
                </button>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl h-64 mb-6"></div>
                  
                  <div className="flex gap-4 mb-6">
                    <motion.a
                      href={selectedProject.liveUrl}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-cyan-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-cyan-700 transition-colors duration-300 flex items-center justify-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <EyeIcon className="w-5 h-5" />
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={selectedProject.githubUrl}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-white/10 text-white py-3 rounded-lg text-center font-semibold hover:bg-white/20 transition-colors duration-300 flex items-center justify-center gap-2"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <CodeBracketIcon className="w-5 h-5" />
                      Source Code
                    </motion.a>
                  </div>
                </div>

                <div>
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Description</h4>
                    <p className="text-gray-300 leading-relaxed">{selectedProject.longDescription}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedProject.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-300">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm text-gray-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}