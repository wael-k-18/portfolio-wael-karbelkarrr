'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillsData = [
    {
      category: 'AI and computer vision',
      skills: [
        'Python',
        'OpenCV',
        'YOLOv8',
        'TensorFlow/Keras',
        'Transfer learning',
        'Image classification',
        'Object detection',
        'Model evaluation',
      ],
    },
    {
      category: 'Backend and data',
      skills: [
        'FastAPI',
        'Flask',
        'REST API design',
        'SQL',
        'PostgreSQL',
        'Supabase Auth & Storage',
        'Relational data modelling',
      ],
    },
    {
      category: 'Frontend and mobile',
      skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Flutter'],
    },
    {
      category: 'Algorithms and planning',
      skills: ['Graphs', 'Topological sorting', 'Constraint-based scheduling', 'Spaced repetition'],
    },
    {
      category: 'Interactive development',
      skills: ['Unity', 'C#', 'WebAR', 'Marker tracking', '3D interaction'],
    },
    {
      category: 'Creative production',
      skills: [
        'Photography',
        'Videography',
        'Reel editing',
        'Campaign planning',
        'Social media strategy',
        'Creative direction',
      ],
    },
  ]

  return (
    <section id="skills" className="py-20 md:py-32 bg-accent/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Technical Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Skills connected directly to my engineering projects, interactive prototypes, and creative production
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillsData.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 border border-border rounded-2xl bg-background hover:border-primary/50 transition-all duration-300"
            >
              <h3 className="text-xl font-bold font-heading mb-6 text-primary">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-accent rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills