'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Experience = () => {
  const experiences = [
    {
      company: 'EcoRecycle AI',
      role: 'Client Project Intern',
      period: '',
      description:
        'Translated a client’s recycling and rewards requirements into a mobile workflow, API contracts, and a relational data model.',
      achievements: [
        'Designed the end-to-end mobile recycling flow from device selection and photo upload to condition scoring and reward points',
        'Defined the technical stack, backend service flow, and API contracts with Flutter and FastAPI',
        'Structured the relational database schema on Supabase and PostgreSQL with YOLOv8-based image verification',
      ],
    },
    {
      company: 'Social Media Marketing Agency',
      role: 'Co-founder & Media Strategist',
      period: '',
      description:
        'Planned campaigns and produced reels, promotional content, and brand storytelling for local hospitality businesses.',
      achievements: [
        'Directed campaign planning, reels production, and brand storytelling for hospitality clients',
        'Past client work includes Upper Deck – Sky Lounge, Yummy Treats, Kalavtika, and Ibris',
      ],
    },
    {
      company: 'Vision Blend',
      role: 'Content Creator',
      period: '~1 Year',
      description:
        'Worked in photography, videography, and social content production for approximately one year.',
      achievements: [
        'Produced photography, videography, and social-first visual content across campaigns',
      ],
    },
    {
      company: 'E-Cell · Bharati Vidyapeeth, Kharghar',
      role: 'Social Media & Leadership',
      period: '',
      description:
        'Held social media and leadership responsibilities, including content planning, team coordination, and promotion of entrepreneurship activities.',
      achievements: [
        'Led content planning and promotional outreach for campus entrepreneurship activities',
        'Coordinated across student teams to organize and publicize E-Cell initiatives',
      ],
    },
    {
      company: 'Momentum Health Club',
      role: 'Core Member · Public Relations & Social Media',
      period: '',
      description:
        'Served on Momentum Health Club’s core team as a public relations member and managed the club’s social media.',
      achievements: [
        'Participated on the college club’s core organizing team in a public relations role',
        'Managed the club’s social media presence, announcements, and community engagement',
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 md:py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-16 text-center">
          Work Experience
        </h2>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.role}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="flex flex-col md:flex-row md:gap-12 group">
                <div className="md:w-1/3 text-left md:text-right mb-4 md:mb-0">
                  <div className="text-lg font-bold font-heading group-hover:text-primary transition-colors">
                    {exp.company}
                  </div>
                  {exp.period && (
                    <div className="text-sm text-muted-foreground mt-1">{exp.period}</div>
                  )}
                </div>

                <div className="md:w-2/3 relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-1.5 w-4 h-4 bg-primary rounded-full hidden md:block" />

                  <h3 className="text-xl font-bold font-heading mb-4">{exp.role}</h3>
                  <p className="text-muted-foreground mb-6">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <span className="text-primary mt-1.5">•</span>
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Experience