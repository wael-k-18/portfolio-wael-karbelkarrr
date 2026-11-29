'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PlusIcon } from 'lucide-react'
import { Cursor } from '@/components/core/cursor'

/**
 * Displays the "More +" animated cursor badge strictly while hovering anchor links.
 */
const LinkCursor = () => {
  const [enabled, setEnabled] = useState(false)
  const [isHoveringLink, setIsHoveringLink] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const media = window.matchMedia('(pointer: fine)')
    const syncPointer = () => setEnabled(media.matches)
    syncPointer()
    media.addEventListener('change', syncPointer)
    return () => media.removeEventListener('change', syncPointer)
  }, [])

  const handlePositionChange = useCallback((x: number, y: number) => {
    const el = document.elementFromPoint(x, y)
    const link = el?.closest('a[href]')
    setIsHoveringLink(Boolean(link))
  }, [])

  useEffect(() => {
    if (!enabled) return

    const handleMouseLeaveWindow = () => {
      setIsHoveringLink(false)
    }

    const handleScroll = () => {
      setIsHoveringLink(false)
    }

    document.addEventListener('mouseleave', handleMouseLeaveWindow)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('blur', handleMouseLeaveWindow)

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeaveWindow)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('blur', handleMouseLeaveWindow)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <Cursor
      visible={isHoveringLink}
      offsetX={14}
      offsetY={14}
      variants={{
        initial: { scale: 0.3, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.3, opacity: 0 },
      }}
      springConfig={{
        bounce: 0.001,
      }}
      transition={{
        ease: 'easeInOut',
        duration: 0.15,
      }}
      onPositionChange={handlePositionChange}
    >
      <motion.div
        animate={{
          width: isHoveringLink ? 80 : 16,
          height: isHoveringLink ? 32 : 16,
        }}
        className="flex items-center justify-center rounded-[24px] bg-gray-500/40 backdrop-blur-md dark:bg-gray-300/40"
      >
        <AnimatePresence>
          {isHoveringLink ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="inline-flex w-full items-center justify-center"
            >
              <div className="inline-flex items-center text-sm text-white dark:text-black">
                More <PlusIcon className="ml-1 h-4 w-4" />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </Cursor>
  )
}

export default LinkCursor
