'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  type SpringOptions,
  type Transition,
  useMotionValue,
  useSpring,
  type Variant,
} from 'framer-motion'
import { cn } from '@/app/lib/utils'

export type CursorProps = {
  children: React.ReactNode
  className?: string
  springConfig?: SpringOptions
  attachToParent?: boolean
  transition?: Transition
  variants?: {
    initial: Variant
    animate: Variant
    exit: Variant
  }
  onPositionChange?: (x: number, y: number) => void
  visible?: boolean
  offsetX?: string | number
  offsetY?: string | number
}

/**
 * Animated custom cursor container supporting both parent-scoped and viewport-wide tracking.
 */
export function Cursor({
  children,
  className,
  springConfig,
  attachToParent = false,
  variants,
  transition,
  onPositionChange,
  visible,
  offsetX = '-50%',
  offsetY = '-50%',
}: CursorProps) {
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(!attachToParent)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      cursorX.set(window.innerWidth / 2)
      cursorY.set(window.innerHeight / 2)
    }
  }, [cursorX, cursorY])

  const cursorXSpring = useSpring(cursorX, springConfig ?? { duration: 0 })
  const cursorYSpring = useSpring(cursorY, springConfig ?? { duration: 0 })

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      onPositionChange?.(e.clientX, e.clientY)
    }

    window.addEventListener('mousemove', updatePosition)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
    }
  }, [cursorX, cursorY, onPositionChange])

  useEffect(() => {
    if (!attachToParent || !cursorRef.current) return

    const parent = cursorRef.current.parentElement
    if (!parent) return

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    parent.addEventListener('mouseenter', handleMouseEnter)
    parent.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      parent.removeEventListener('mouseenter', handleMouseEnter)
      parent.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [attachToParent])

  const shouldShow = visible !== undefined ? visible : isVisible

  return (
    <motion.div
      ref={cursorRef}
      className={cn('pointer-events-none fixed left-0 top-0 z-50', className)}
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: offsetX,
        translateY: offsetY,
      }}
    >
      <AnimatePresence>
        {shouldShow && (
          <motion.div
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            transition={transition}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
