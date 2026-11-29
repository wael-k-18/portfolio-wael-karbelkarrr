'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Publications = () => {
  const publications = [
    {
      title:
        'Deep Learning-Based Intelligent E-Waste Classification System for Smart Recycling Using YOLOv8 and Roboflow',
      venue: 'IRJMETS – Volume 8, Issue 10, October 2026',
      status:
        'Accepted for publishing in IRJMETS – Volume 8, Issue 10, October 2026.',
      link: 'https://drive.google.com/drive/folders/1m3fWWB2nnPpPdeFd3gXVfRYnUDC-jN9u',
    },
  ]

  return (
    <section id="publications" className="py-20 md:py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          Publications
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Research work in deep learning and computer vision for smart recycling
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
        {publications.map((pub, index) => (
          <motion.a
            key={pub.title}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="block p-6 md:p-8 border border-border rounded-xl hover:border-primary hover:bg-accent/30 transition-all duration-300 group cursor-pointer"
          >
            <span className="inline-block text-xs font-medium uppercase tracking-wider px-3 py-1 bg-accent rounded-full mb-4">
              Accepted · {pub.venue}
            </span>
            <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">
              {pub.title}
            </h3>
            <p className="text-muted-foreground mb-5">{pub.status}</p>
            <span className="inline-flex items-center text-sm font-medium group-hover:underline">
              View Paper &amp; Acceptance →
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export default Publications