'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Laptop, Smartphone, BarChart3 } from 'lucide-react'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const projects = [
    {
      title: '프로젝트 1',
      description: '프로젝트에 대한 간단한 설명을 여기에 작성합니다.',
      icon: <Laptop size={48} />,
      technologies: ['React', 'Node.js', 'MongoDB'],
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      title: '프로젝트 2',
      description: '프로젝트에 대한 간단한 설명을 여기에 작성합니다.',
      icon: <Smartphone size={48} />,
      technologies: ['JavaScript', 'CSS3', 'HTML5'],
      githubUrl: '#',
      liveUrl: '#',
    },
    {
      title: '프로젝트 3',
      description: '프로젝트에 대한 간단한 설명을 여기에 작성합니다.',
      icon: <BarChart3 size={48} />,
      technologies: ['Python', 'Flask', 'SQLite'],
      githubUrl: '#',
      liveUrl: '#',
    },
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-5">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          프로젝트
        </motion.h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center">
                <div className="text-white">
                  {project.icon}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    <Github size={18} />
                    GitHub
                  </a>
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
