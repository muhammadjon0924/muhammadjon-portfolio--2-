import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
gsap.registerPlugin(ScrollToPlugin)
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const go = (id) => {
  const el = document.getElementById(id)
  if (el) gsap.to(window, { scrollTo: { y: el, offsetY: id === 'home' ? 0 : 70 }, duration: reduced() ? 0 : 1, ease: 'power3.inOut' })
}
export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
)
export function Tilt({ children, className = '', max = 8 }) {
  const [t, setT] = useState('')
  return (
    <div className={className} style={{ transform: t || undefined, transition: 'transform .2s ease-out' }}
      onMouseMove={(e) => { if (reduced()) return; const b = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; setT(`perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`) }}
      onMouseLeave={() => setT('')}>{children}</div>
  )
}
export function Magnetic({ children }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 })
  return (
    <motion.div className="inline-block" style={{ x: sx, y: sy }}
      onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - b.left - b.width / 2) * 0.25); y.set((e.clientY - b.top - b.height / 2) * 0.25) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}
export const Heading = ({ eyebrow, title }) => (
  <div className="mb-14 text-center"><Reveal><p className="eyebrow">{eyebrow}</p></Reveal><Reveal delay={0.1}><h2 className="h2">{title}</h2></Reveal></div>
)
export function Photo({ src, label, className = '' }) {
  const [bad, setBad] = useState(false)
  return bad
    ? <div className={`grid place-items-center bg-gradient-to-br from-violet-600/30 via-zinc-900 to-sky-500/20 text-xs uppercase tracking-[.25em] text-zinc-400 ${className}`}>{label}</div>
    : <img src={src} alt={label} loading="lazy" onError={() => setBad(true)} className={`object-cover ${className}`} />
}
