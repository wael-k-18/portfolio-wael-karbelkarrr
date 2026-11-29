'use client'

import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          About Me
        </h2>
        <div className="max-w-none text-left space-y-4">
          <p className="text-lg leading-relaxed">
            I’m Wael, a B.Tech Computer Science and Engineering student specializing in AI and Machine Learning at
            Bharati Vidyapeeth, Kharghar. I’m especially interested in computer vision and the software around it —
            driven by a simple question: <em>Once a model detects something, what should the application do next?</em>
          </p>
          <p className="text-lg leading-relaxed">
            That question shows up across my work. In my ambulance-priority project, a detection feeds into a
            traffic-signal decision. In EcoRecycle AI, a device assessment feeds into a recycling reward. I’ve also
            completed a tech internship at Intermind Solutions, where I worked in Figma to build the UI for an app,
            and I enjoy building interactive worlds people can explore — from a browser-based AR museum to a voxel
            world in Unity.
          </p>
          <p className="text-lg leading-relaxed">
            My creative background spans graphic design, photography, videography, and social media. I spent about a
            year creating content at Vision Blend, served on Momentum Health Club’s core team as a public relations
            member managing the club’s social media, and later co-founded a social media marketing agency. I’m
            currently interested in opportunities across AI/ML, computer vision, and full-stack development.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Outside of tech and design, I stay active in sports as a footballer, swimmer, and sprinter — and unwind
            through painting and gardening.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          {
            title: 'AI/ML & Computer Vision',
            desc: 'Detection-to-decision systems, from traffic priority to EcoRecycle AI',
          },
          {
            title: 'Full-Stack, UI & Interactive',
            desc: 'App UI design in Figma (Intermind Solutions), browser AR, and Unity worlds',
          },
          {
            title: 'Creative & Brand Strategy',
            desc: 'Graphic design, photography, videography, Vision Blend, Momentum Health Club PR, and agency co-founder',
          },
        ].map((skill, i) => (
          <motion.div
            key={skill.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            className="p-6 border border-border rounded-xl hover:border-primary transition-colors"
          >
            <h3 className="text-xl font-bold font-heading mb-2">{skill.title}</h3>
            <p className="text-muted-foreground">{skill.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default About