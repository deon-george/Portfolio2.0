import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  return (
    <div className="hero container">
      <div className="hero-left">
        <motion.h1 initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          Hi, I'm <span style={{ color: 'var(--accent' }}>Deon</span> — a Web & AI tinkerer.
        </motion.h1>
        <motion.p initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
          I build interactive web apps, explore AI/ML, and make neat tools that solve small problems.
        </motion.p>

        <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
          <a href="#" className="glass" style={{ padding: '0.6rem 0.9rem', textDecoration: 'none', color: 'var(--text)' }}>See my work</a>
          <a href="#" className="glass" style={{ padding: '0.6rem 0.9rem', textDecoration: 'none', color: 'var(--text)' }}>Resume</a>
        </div>

        <motion.div style={{ marginTop: 16, display: 'flex', gap: 8 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}>
          <a className="glass" style={{ padding: '0.5rem', color: 'var(--text)' }} href="#"><FaGithub /></a>
          <a className="glass" style={{ padding: '0.5rem', color: 'var(--text)' }} href="#"><FaLinkedin /></a>
        </motion.div>
      </div>

      <motion.div className="hero-right" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
        <div className="glass" style={{ width: 320, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Project Hydra</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6 }}>A quick demo of idea capture & note tools</div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
