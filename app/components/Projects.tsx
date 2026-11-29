'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Projects = () => {
  const projects = [
    {
      name: 'EcoRecycle AI',
      subtitle: 'Client internship project',
      description:
        'Designed a mobile recycling workflow where users select a device, upload photos and receive a condition-based score linked to reward points. My project work included the technical stack, backend service flow, API design and database structure.',
      tech: ['Flutter', 'FastAPI', 'Supabase', 'PostgreSQL', 'YOLOv8-based image verification'],
      link: 'https://github.com/wael-k-18/ewaste-recyling-app-demo',
    },
    {
      name: 'AmbuRouteAI / ResQRoute AI',
      subtitle: 'Ambulance signal-priority prototype',
      description:
        'Built a prototype that connects ambulance detection with location and route information to determine when an approaching ambulance should receive signal priority and when normal traffic flow should resume.',
      tech: ['Python', 'YOLOv8', 'OpenCV', 'GPS proximity', 'geofencing', 'Google Maps API'],
      link: 'https://github.com/wael-k-18/ambulance-route-ai-driven-detection-traffic-signal',
    },
    {
      name: 'Real-Time Face Mask Detection',
      subtitle: 'Deep learning project',
      description:
        'Built a two-stage webcam pipeline. A face detector locates each face, then a fine-tuned MobileNetV2 classifies the crop as masked or unmasked and displays a confidence score.',
      tech: ['Python', 'OpenCV DNN', 'SSD ResNet-10', 'MobileNetV2', 'TensorFlow/Keras', 'confusion matrix evaluation'],
      link: 'https://github.com/wael-k-18/face-mask-detection',
    },
  ]

  return (
    <section id="projects" className="py-20 md:py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          Featured Projects
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A selection of my work across computer vision, AI/ML systems, and full-stack applications
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col justify-between p-6 border border-border rounded-xl hover:border-primary hover:bg-accent/50 transition-all duration-300 group cursor-pointer"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                {project.subtitle}
              </p>
              <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              <p className="text-muted-foreground mb-5 leading-relaxed">{project.description}</p>
            </div>

            <div>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 bg-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span className="inline-flex items-center text-sm font-medium group-hover:underline">
                View on GitHub →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export default Projects