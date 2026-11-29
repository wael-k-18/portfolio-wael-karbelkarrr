'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ─── types ───────────────────────────────────────────────────────────────────
interface Vec2 { x: number; y: number }

// ─── seeded random (mulberry32) ───────────────────────────────────────────────
function mulberry32(seed: number) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

// ─── pixel drawing helpers ────────────────────────────────────────────────────
function drawPixelRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color
  // snap to 2px grid for pixel-art feel
  ctx.fillRect(Math.round(x / 2) * 2, Math.round(y / 2) * 2, Math.round(w / 2) * 2, Math.round(h / 2) * 2)
}

function drawPixelCircle(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) {
  ctx.strokeStyle = color
  ctx.lineWidth = 2
  // pixelated circle via thick arc
  ctx.beginPath()
  ctx.arc(Math.round(cx), Math.round(cy), r, 0, Math.PI * 2)
  ctx.stroke()
}

// ─── pitch drawing ────────────────────────────────────────────────────────────
function drawPitch(ctx: CanvasRenderingContext2D, W: number, H: number) {
  ctx.clearRect(0, 0, W, H)

  const lc = 'rgba(220,220,220,0.55)'   // line color
  const lw = 2

  ctx.lineWidth = lw

  // outer boundary
  const margin = { x: W * 0.05, y: H * 0.05 }
  const pw = W - margin.x * 2
  const ph = H - margin.y * 2

  drawPixelRect(ctx, margin.x, margin.y, pw, ph, 'transparent')
  ctx.strokeStyle = lc
  ctx.strokeRect(margin.x, margin.y, pw, ph)

  // halfway line
  ctx.strokeStyle = lc
  ctx.beginPath()
  ctx.moveTo(margin.x, H / 2)
  ctx.lineTo(margin.x + pw, H / 2)
  ctx.stroke()

  // center circle
  drawPixelCircle(ctx, W / 2, H / 2, Math.min(pw, ph) * 0.12, lc)

  // center dot
  drawPixelRect(ctx, W / 2 - 2, H / 2 - 2, 4, 4, lc)

  // penalty boxes (top + bottom)
  const pbW = pw * 0.44
  const pbH = ph * 0.18
  const pbX = margin.x + (pw - pbW) / 2

  // top penalty box
  ctx.strokeStyle = lc
  ctx.strokeRect(pbX, margin.y, pbW, pbH)
  // bottom penalty box
  ctx.strokeRect(pbX, margin.y + ph - pbH, pbW, pbH)

  // goal areas (inner boxes)
  const gbW = pw * 0.22
  const gbH = ph * 0.07
  const gbX = margin.x + (pw - gbW) / 2
  ctx.strokeRect(gbX, margin.y, gbW, gbH)
  ctx.strokeRect(gbX, margin.y + ph - gbH, gbW, gbH)

  // penalty spots
  drawPixelRect(ctx, W / 2 - 2, margin.y + pbH - 4, 4, 4, lc)
  drawPixelRect(ctx, W / 2 - 2, margin.y + ph - pbH + 4 - 4, 4, 4, lc)

  // corner arcs
  const cr = Math.min(pw, ph) * 0.03
  const corners: [number, number, number, number][] = [
    [margin.x, margin.y, 0, Math.PI / 2],
    [margin.x + pw, margin.y, Math.PI / 2, Math.PI],
    [margin.x + pw, margin.y + ph, Math.PI, (3 * Math.PI) / 2],
    [margin.x, margin.y + ph, (3 * Math.PI) / 2, 2 * Math.PI],
  ]
  ctx.strokeStyle = lc
  for (const [cx, cy, sa, ea] of corners) {
    ctx.beginPath()
    ctx.arc(cx, cy, cr, sa, ea)
    ctx.stroke()
  }
}

// ─── player drawing ───────────────────────────────────────────────────────────
function drawPlayer(ctx: CanvasRenderingContext2D, pos: Vec2, label: string, highlighted: boolean) {
  const size = 8
  const color = highlighted ? 'rgba(255,255,255,0.9)' : 'rgba(180,180,180,0.65)'
  drawPixelRect(ctx, pos.x - size / 2, pos.y - size / 2, size, size, color)
  if (highlighted) {
    ctx.fillStyle = 'rgba(255,255,255,0.4)'
    ctx.font = '8px monospace'
    ctx.fillText(label, pos.x + 6, pos.y + 3)
  }
}

// ─── ball drawing ─────────────────────────────────────────────────────────────
function drawBall(ctx: CanvasRenderingContext2D, pos: Vec2) {
  drawPixelRect(ctx, pos.x - 4, pos.y - 4, 8, 8, 'rgba(255,255,255,0.95)')
  drawPixelRect(ctx, pos.x - 2, pos.y - 2, 4, 4, 'rgba(60,60,60,0.8)')
}

// ─── goal celebration ────────────────────────────────────────────────────────
function drawGoalFlash(ctx: CanvasRenderingContext2D, W: number, H: number, alpha: number) {
  ctx.fillStyle = `rgba(255,255,255,${alpha * 0.08})`
  ctx.fillRect(0, 0, W, H)
  if (alpha > 0.5) {
    ctx.fillStyle = `rgba(255,255,255,${(alpha - 0.5) * 0.6})`
    ctx.font = `bold ${Math.round(W * 0.08)}px monospace`
    ctx.textAlign = 'center'
    ctx.fillText('GOAL!', W / 2, H / 2)
    ctx.textAlign = 'left'
  }
}

// ─── main component ───────────────────────────────────────────────────────────
export default function FootballBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // disable anti-aliasing for pixel-art look
    ctx.imageSmoothingEnabled = false

    // ── session seed (deterministic per visit) ──
    const rng = mulberry32(Math.floor(Date.now() / (1000 * 60 * 10))) // changes every 10 min

    // ── generate passing route ──
    // We always go: GK → [LB or RB] → CM → [LW or RW] → ST → GOAL
    const pickRoute = () => {
      const leftSide = rng() > 0.5
      return leftSide ? ['GK', 'LB', 'CM', 'LW', 'ST'] : ['GK', 'RB', 'CM', 'RW', 'ST']
    }
    const route = pickRoute()

    // ── resize handler ──
    let W = 0, H = 0
    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      ctx.imageSmoothingEnabled = false
      render(currentProgress)
    }

    // ── player positions (normalized 0-1, then scaled) ──
    const getPositions = (): Record<string, Vec2> => {
      const m = { x: W * 0.05, y: H * 0.05 }
      const pw = W - m.x * 2
      const ph = H - m.y * 2
      return {
        GK:  { x: m.x + pw * 0.5,  y: m.y + ph * 0.08 },
        LB:  { x: m.x + pw * 0.15, y: m.y + ph * 0.25 },
        RB:  { x: m.x + pw * 0.85, y: m.y + ph * 0.25 },
        CB1: { x: m.x + pw * 0.35, y: m.y + ph * 0.20 },
        CB2: { x: m.x + pw * 0.65, y: m.y + ph * 0.20 },
        CM:  { x: m.x + pw * 0.5,  y: m.y + ph * 0.48 },
        LW:  { x: m.x + pw * 0.15, y: m.y + ph * 0.72 },
        RW:  { x: m.x + pw * 0.85, y: m.y + ph * 0.72 },
        ST:  { x: m.x + pw * 0.5,  y: m.y + ph * 0.86 },
        GOAL:{ x: m.x + pw * 0.5,  y: m.y + ph * 0.97 },
      }
    }

    // interpolate ball between route waypoints based on overall 0–1 progress
    const getBallPos = (progress: number, positions: Record<string, Vec2>): Vec2 => {
      const waypoints = [...route, 'GOAL']
      const segments = waypoints.length - 1
      const seg = Math.min(progress * segments, segments - 0.001)
      const segIdx = Math.floor(seg)
      const t = seg - segIdx
      const from = positions[waypoints[segIdx]]
      const to = positions[waypoints[segIdx + 1]]

      // ease within segment
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

      // slight arc offset for passing feel
      const midX = (from.x + to.x) / 2 + (rng() - 0.5) * 30
      const midY = (from.y + to.y) / 2

      if (eased < 0.5) {
        const tt = eased * 2
        return {
          x: from.x + (midX - from.x) * tt,
          y: from.y + (midY - from.y) * tt,
        }
      } else {
        const tt = (eased - 0.5) * 2
        return {
          x: midX + (to.x - midX) * tt,
          y: midY + (to.y - midY) * tt,
        }
      }
    }

    // ── render ──
    let currentProgress = 0
    const render = (progress: number) => {
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)
      ctx.save()
      ctx.globalAlpha = 1
      drawPitch(ctx, W, H)

      const positions = getPositions()

      // determine active player (who has the ball segment-wise)
      const waypoints = [...route, 'GOAL']
      const segments = waypoints.length - 1
      const seg = Math.min(progress * segments, segments - 0.001)
      const segIdx = Math.floor(seg)
      const activePlayers = new Set([waypoints[segIdx], waypoints[Math.min(segIdx + 1, waypoints.length - 1)]])

      // draw all players
      const allPlayers = ['GK', 'LB', 'RB', 'CB1', 'CB2', 'CM', 'LW', 'RW', 'ST']
      for (const p of allPlayers) {
        drawPlayer(ctx, positions[p], p, activePlayers.has(p))
      }

      // draw ball
      const ballPos = getBallPos(progress, positions)
      drawBall(ctx, ballPos)

      // draw trail (last few positions)
      const trailSteps = 6
      for (let i = 1; i <= trailSteps; i++) {
        const tp = Math.max(0, progress - i * 0.008)
        const tPos = getBallPos(tp, positions)
        ctx.fillStyle = `rgba(255,255,255,${0.08 - i * 0.012})`
        ctx.fillRect(tPos.x - 2, tPos.y - 2, 4, 4)
      }

      // goal flash when near end
      if (progress > 0.92) {
        const alpha = (progress - 0.92) / 0.08
        drawGoalFlash(ctx, W, H, alpha)
      }

      ctx.restore()
    }

    // ── GSAP ScrollTrigger ──
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        currentProgress = self.progress
        render(currentProgress)
      },
    })

    // initial render + resize
    resize()
    window.addEventListener('resize', resize)

    return () => {
      st.kill()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.13,
        imageRendering: 'pixelated',
      }}
      aria-hidden="true"
    />
  )
}
