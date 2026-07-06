import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type VideoSlide = {
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  videoUrl: string
}

const slides: VideoSlide[] = [
  {
    eyebrow: 'Industrial power transmission',
    title: 'Engineered idlers that outlast the plant',
    description: 'Built for harsh conveyor loads, long duty cycles, and low-maintenance performance.',
    ctaLabel: 'Explore idlers',
    ctaHref: '/products',
    videoUrl: '/src/assets/sample.mp4',
  }
]

export function VideoScrollSlider() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const activeIndexRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current

    if (!section || !track) {
      return
    }

    const totalSlides = slides.length
    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${section.offsetWidth * (totalSlides - 1)}`,
      scrub: 1,
      pin: true,
      onUpdate: (self) => {
        const nextIndex = Math.round(self.progress * (totalSlides - 1))
        const clampedIndex = Math.max(0, Math.min(totalSlides - 1, nextIndex))
        if (clampedIndex !== activeIndexRef.current) {
          activeIndexRef.current = clampedIndex
          setActiveIndex(clampedIndex)
        }
      },
    })

    const handleWheel = (event: WheelEvent) => {
      if (!track) return
      event.preventDefault()
      const direction = event.deltaY > 0 ? 1 : -1
      const nextIndex = Math.max(0, Math.min(totalSlides - 1, activeIndexRef.current + direction))
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
        gsap.to(track, {
          xPercent: -100 * nextIndex,
          duration: 0.8,
          ease: 'power3.out',
        })
      }
    }

    section.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      section.removeEventListener('wheel', handleWheel)
      trigger.kill()
      gsap.killTweensOf(track)
    }
  }, [])

  useEffect(() => {
    if (trackRef.current) {
      gsap.to(trackRef.current, {
        xPercent: -100 * activeIndex,
        duration: 0.8,
        ease: 'power3.out',
      })
    }
  }, [activeIndex])

  return (
    <section ref={sectionRef} className="relative h-[78vh] w-full max-w-full overflow-hidden rounded-[28px] border border-white/10 bg-black/20 shadow-2xl sm:h-[84vh]">
      <div ref={trackRef} className="flex h-full w-full will-change-transform">
        {slides.map((slide, index) => (
          <div key={slide.title} className="relative h-full min-w-full overflow-hidden">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={slide.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,7,18,0.84)_0%,rgba(3,7,18,0.42)_45%,rgba(3,7,18,0.12)_100%)]" />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-[11px] uppercase tracking-[0.35em] text-ink-100/90 sm:p-6">
              <span>Scroll-driven reel</span>
              <span>
                {String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end p-6 sm:p-8 lg:p-10">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.35em] text-brand-200">{slide.eyebrow}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                  {slide.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-100 sm:text-base">
                  {slide.description}
                </p>
                <a
                  href={slide.ctaHref}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
                >
                  {slide.ctaLabel}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((slide, index) => (
          <span
            key={slide.title}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex ? 'w-8 bg-accent-400' : 'w-2 bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
