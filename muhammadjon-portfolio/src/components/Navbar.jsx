import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV } from '../data'
import { go, Magnetic } from './ui'
export default function Navbar() {
  const [scrolled, setS] = useState(false), [open, setO] = useState(false), [active, setA] = useState('home')
  useEffect(() => {
    const f = () => setS(window.scrollY > 40); f()
    window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  const nav = (id) => { setO(false); go(id) }
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4">
      <motion.nav aria-label="Main" initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`flex w-full max-w-4xl items-center justify-between rounded-full border border-white/12 backdrop-blur-[25px] transition-all duration-500 ${scrolled ? 'bg-black/70 px-4 py-2 shadow-[0_10px_40px_rgba(0,0,0,.6)]' : 'bg-black/30 px-5 py-3'}`}>
        <button onClick={() => nav('home')} className="text-sm font-bold tracking-[.25em]">MUHAMMADJON</button>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.filter(([id]) => id !== 'contact').map(([id, l]) => (
            <li key={id}><button onClick={() => nav(id)} aria-current={active === id ? 'page' : undefined} className="relative rounded-full px-4 py-2 text-sm text-zinc-300 transition hover:scale-105 hover:text-white">
              {active === id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-white/10" />}<span className="relative">{l}</span></button></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden md:block"><Magnetic><button onClick={() => nav('contact')} className="btn-primary !px-5 !py-2">Contact</button></Magnetic></span>
          <button className="grid h-9 w-9 place-items-center rounded-full bg-white/10 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setO(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, scale: 0.9, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: -10 }} style={{ transformOrigin: 'top' }}
            className="glass mt-2 w-full max-w-4xl space-y-1 !rounded-3xl bg-black/70 p-3 md:hidden">
            {NAV.map(([id, l], i) => (
              <motion.li key={id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <button onClick={() => nav(id)} className={`w-full rounded-2xl px-4 py-3 text-left ${active === id ? 'bg-white/10' : ''}`}>{l}</button>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
