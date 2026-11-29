'use client'

import React, { useEffect, useRef, useState } from 'react'
import { animate, motion, useMotionValue } from 'framer-motion'
import { cn } from '@/app/lib/utils'

export type InfiniteSliderProps = {
  children: React.ReactNode
  gap?: number
  speed?: number
  speedOnHover?: number
  direction?: 'horizontal' | 'vertical'
  reverse?: boolean
  className?: string
}

/**
 * Smoothly loops children horizontally or vertically with optional hover speed adjustment.
 */
export function InfiniteSlider({
  children,
  gap = 16,
  speed = 65,
  speedOnHover,
  direction = 'horizontal',
  reverse = false,
  className,
}: InfiniteSliderProps) {
  const [currentSpeed, setCurrentSpeed] = useState(speed)
  const [contentSize, setContentSize] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [key, setKey] = useState(0)

  const copyRef = useRef<HTMLDivElement>(null)
  const translation = useMotionValue(0)

  useEffect(() => {
    setCurrentSpeed(speed)
  }, [speed])

  useEffect(() => {
    const el = copyRef.current
    if (!el) return

    const updateSize = () => {
      const rect = el.getBoundingClientRect()
      setContentSize(direction === 'horizontal' ? rect.width : rect.height)
    }

    updateSize()

    const observer = new ResizeObserver(updateSize)
    observer.observe(el)

    return () => observer.disconnect()
  }, [direction, children])

  useEffect(() => {
    if (contentSize <= 0) return

    const totalDistance = contentSize + gap
    const from = reverse ? -totalDistance : 0
    const to = reverse ? 0 : -totalDistance

    if (currentSpeed <= 0) {
      return
    }

    let controls: ReturnType<typeof animate>

    if (isTransitioning) {
      const current = translation.get()
      const remainingDistance = Math.abs(current - to)
      const transitionDuration = remainingDistance / currentSpeed

      controls = animate(translation, [current, to], {
        ease: 'linear',
        duration: transitionDuration,
        onComplete: () => {
          setIsTransitioning(false)
          setKey((prev) => prev + 1)
        },
      })
    } else {
      const duration = totalDistance / currentSpeed
      controls = animate(translation, [from, to], {
        ease: 'linear',
        duration,
        repeat: Infinity,
        repeatType: 'loop',
        repeatDelay: 0,
        onRepeat: () => {
          translation.set(from)
        },
      })
    }

    return () => controls?.stop()
  }, [key, currentSpeed, contentSize, gap, isTransitioning, reverse, translation])

  const hoverHandlers =
    speedOnHover !== undefined
      ? {
          onMouseEnter: () => {
            setIsTransitioning(true)
            setCurrentSpeed(speedOnHover)
          },
          onMouseLeave: () => {
            setIsTransitioning(true)
            setCurrentSpeed(speed)
          },
        }
      : {}

  const trackLayout = direction === 'horizontal' ? 'flex-row w-max' : 'flex-col h-max'
  const copyLayout = direction === 'horizontal' ? 'flex-row' : 'flex-col'

  return (
    <div className={cn('overflow-hidden', className)}>
      <motion.div
        className={cn('flex', trackLayout)}
        style={{
          ...(direction === 'horizontal' ? { x: translation } : { y: translation }),
          gap: `${gap}px`,
        }}
        {...hoverHandlers}
      >
        <div
          ref={copyRef}
          className={cn('flex shrink-0', copyLayout)}
          style={{ gap: `${gap}px` }}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className={cn('flex shrink-0', copyLayout)}
          style={{ gap: `${gap}px` }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  )
}
