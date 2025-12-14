import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTheme } from '../theme/ThemeContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const loc = useLocation()
  const { theme } = useTheme()

  return (
    <motion.nav initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="navbar glass">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={{ fontWeight: 700, color: 'var(--accent)', fontFamily: 'Fira Code, monospace' }}>~/dhanush</div>
        <div className="badge">Portfolio</div>
      </div>

      <div className="nav-links">
        <Link to="/" style={{ color: loc.pathname === '/' ? 'var(--text)' : undefined }}>Home</Link>
        <Link to="/about" style={{ color: loc.pathname === '/about' ? 'var(--text)' : undefined }}>About</Link>
        <Link to="/contact" style={{ color: loc.pathname === '/contact' ? 'var(--text)' : undefined }}>Contact</Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <ThemeToggle />
      </div>
    </motion.nav>
  )
}
