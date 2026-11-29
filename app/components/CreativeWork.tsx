'use client'

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Film, X } from 'lucide-react'
import { InfiniteSlider } from '@/components/core/infinite-slider'

type PosterItem = {
  src: string
  title: string
  category: string
  credit: string
}

const posters: PosterItem[] = [
  {
    src: '/images/creative/trident-660-after-hours.jpg',
    title: 'After Hours — Triumph Trident 660',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/upper-deck-botanical-cocktail.jpg',
    title: 'Upper Deck – Sky Lounge · Botanical Cocktail',
    category: 'Upper Deck – Sky Lounge',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/yummy-treats-laddu.jpg',
    title: 'Yummy Treats · Festive Laddu Campaign',
    category: 'Yummy Treats',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/yummy-treats-barfi.jpg',
    title: 'Yummy Treats · Barfi Assortment',
    category: 'Yummy Treats',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/yummy-treats-mithai.jpg',
    title: 'Yummy Treats · Mithai Box Campaign',
    category: 'Yummy Treats',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/boat-headphones-crt.jpg',
    title: 'boAt · CRT Headphones Study',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/skyline-gtr-tunnel-datamosh.jpg',
    title: 'Nissan Skyline GT-R · Tunnel Datamosh',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/upper-deck-orange-cocktail.jpg',
    title: 'Upper Deck – Sky Lounge · Orangé',
    category: 'Upper Deck – Sky Lounge',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/lime-soda-datamosh.jpg',
    title: 'LIME · Soda-Can Datamosh Study',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/split-time-swimmer.jpg',
    title: 'Split Time · Sports Poster Study',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/upper-deck-served-right.jpg',
    title: 'Upper Deck – Sky Lounge · Served Right',
    category: 'Upper Deck – Sky Lounge',
    credit: 'Campaign creative & graphic design',
  },
  {
    src: '/images/creative/koss-porta-pro-crt.jpg',
    title: 'Koss Porta Pro · CRT Screen Study',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/porsche-gt3rs-pixel-road.jpg',
    title: 'Porsche GT3 RS · Alpine Pixel Cut',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/nike-cortez-cosmos.jpg',
    title: 'Nike Cortez · Motion Blur Floral Study',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/espresso-mokapot-halftone.jpg',
    title: 'Espresso 2.50 · Halftone Receipt Print',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/thermal-hand-gearshift.jpg',
    title: 'Thermal Print · Hand & Shift Knob',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
  {
    src: '/images/creative/mountain-cap-collage.jpg',
    title: 'Layered Paper Trail · Cap Collage',
    category: 'Independent Poster Study',
    credit: 'Art direction & poster design',
  },
]

const pillars = [
  {
    title: 'Upper Deck – Sky Lounge',
    tag: 'Hospitality Campaigns',
    description:
      'Rooftop ambience, food and beverage reels, banquet promotions, and live-match screening campaigns crafted for social media.',
    previews: [posters[1], posters[7], posters[10]],
  },
  {
    title: 'Yummy Treats',
    tag: 'Food & Short-Form Reels',
    description:
      'Street-food and mithai content, shop ambience, and humorous short-form reels designed to drive local engagement.',
    previews: [posters[2], posters[3], posters[4]],
  },
  {
    title: 'Independent Poster Experiments',
    tag: 'Art Direction & Poster Design',
    description:
      'Triumph Trident 660 pixel-road artwork, CRT-inspired boAt headphone graphics, sports posters, and soda-can datamosh studies.',
    previews: [posters[5], posters[8], posters[9]],
  },
]

const reels = [
  {
    title: 'Instagram Reel · Edit Showcase 01',
    subtitle: 'Short-form video editing, pacing & social media storytelling',
    handle: 'instagram.com/reel/DSHeH1nDO3X',
    href: 'https://www.instagram.com/reel/DSHeH1nDO3X/',
  },
  {
    title: 'Instagram Reel · Edit Showcase 02',
    subtitle: 'Short-form video editing, transitions & visual direction',
    handle: 'instagram.com/reel/DM-Wg-myeie',
    href: 'https://www.instagram.com/reel/DM-Wg-myeie/',
  },
]

const CreativeWork = () => {
  const [selectedPoster, setSelectedPoster] = useState<PosterItem | null>(null)
  const coverPoster = posters[0]

  useEffect(() => {
    if (!selectedPoster) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPoster(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPoster])

  return (
    <section id="creative" className="py-20 md:py-32 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
          Selected Creative Work
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Social media agency campaigns, hospitality reels, and graphic design experiments shaped by retro Japanese neon and Tokyo Drift visual energy
        </p>
      </motion.div>

      {/* Cover Feature: Emerald Triumph Trident 660 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto mb-10 border border-border rounded-2xl overflow-hidden bg-accent/20"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          <button
            type="button"
            onClick={() => setSelectedPoster(coverPoster)}
            className="md:col-span-5 relative group overflow-hidden bg-black text-left cursor-pointer"
            aria-label={`Inspect ${coverPoster.title}`}
          >
            <img
              src={coverPoster.src}
              alt={coverPoster.title}
              className="w-full h-[340px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span className="absolute bottom-3 left-3 text-xs px-3 py-1 rounded-full bg-black/75 text-white border border-white/15">
              Click to view full poster
            </span>
          </button>

          <div className="md:col-span-7 p-8 md:p-10">
            <span className="inline-block text-xs font-medium uppercase tracking-wider px-3 py-1 bg-accent rounded-full mb-4">
              Visual Direction · Cover Study
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-heading mb-4">
              Retro Neon, Pixel-Road &amp; Brand Storytelling
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Across hospitality client campaigns and independent poster series, my visual style blends punchy
              typography, tactile print textures, CRT scanlines, and retro Japanese neon / Tokyo Drift night-drive
              atmosphere — anchored by the emerald Triumph Trident 660 <em>After Hours</em> study.
            </p>
            <p className="text-sm text-muted-foreground">
              Every project combines concept direction, layout design, and visual storytelling tailored for social feeds and print.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Three Creative Work Pillars Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
        {pillars.map((pillar, index) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex flex-col justify-between p-6 border border-border rounded-xl hover:border-primary transition-colors"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                {pillar.tag}
              </p>
              <h3 className="text-xl font-bold font-heading mb-3">{pillar.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{pillar.description}</p>
            </div>

            <div className="flex gap-3">
              {pillar.previews.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSelectedPoster(item)}
                  className="relative w-16 h-20 rounded-lg overflow-hidden border border-border hover:border-primary transition-colors cursor-pointer shrink-0"
                  aria-label={`View ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Video & Reel Editing Showcase */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="mb-6">
          <h3 className="text-2xl font-bold font-heading">Video &amp; Reel Editing</h3>
          <p className="text-sm text-muted-foreground">
            Selected short-form reels edited for social campaigns
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reels.map((reel, index) => (
            <motion.a
              key={reel.href}
              href={reel.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4 p-6 border border-border rounded-xl hover:border-primary hover:bg-accent/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-lg bg-accent flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Film className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-lg font-bold font-heading mb-1 group-hover:text-primary transition-colors">
                  {reel.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-2">{reel.subtitle}</p>
                <p className="text-xs text-muted-foreground truncate mb-3">{reel.handle}</p>
                <span className="inline-flex items-center text-sm font-medium group-hover:underline">
                  Watch Reel on Instagram →
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Graphic Design Infinite Slider Showcase */}
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h3 className="text-2xl font-bold font-heading">Graphic Design &amp; Poster Archive</h3>
            <p className="text-sm text-muted-foreground">
              Hover to slow down · Click any poster to view full-size
            </p>
          </div>
          <span className="text-xs text-muted-foreground uppercase tracking-wider">
            {posters.length} Works
          </span>
        </div>

        <InfiniteSlider speed={65} speedOnHover={20} gap={24} className="py-2">
          {posters.map((poster) => (
            <button
              key={poster.src}
              type="button"
              onClick={() => setSelectedPoster(poster)}
              className="group relative shrink-0 w-[210px] sm:w-[240px] aspect-[4/5] rounded-[8px] overflow-hidden border border-border hover:border-primary transition-colors cursor-pointer text-left bg-accent/30"
              aria-label={`Open ${poster.title}`}
            >
              <img
                src={poster.src}
                alt={poster.title}
                draggable={false}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-xs font-medium text-white truncate">{poster.title}</p>
                <p className="text-[11px] text-white/75 truncate">{poster.credit}</p>
              </div>
            </button>
          ))}
        </InfiniteSlider>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPoster(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-background border border-border rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPoster(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="bg-black flex items-center justify-center max-h-[75vh]">
                <img
                  src={selectedPoster.src}
                  alt={selectedPoster.title}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </div>

              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-border">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {selectedPoster.category}
                  </p>
                  <h4 className="text-lg font-bold font-heading">{selectedPoster.title}</h4>
                </div>
                <span className="text-xs px-3 py-1 bg-accent rounded-full self-start sm:self-center">
                  {selectedPoster.credit}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default CreativeWork
