'use client'

import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-6xl md:text-8xl font-bold font-heading">
          Wael Karbelkar
        </h1>
      </motion.div>
    </section>
  )
}

export default Hero