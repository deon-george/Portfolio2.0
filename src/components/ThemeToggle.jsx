import { useTheme } from '../theme/ThemeContext'
import { FaSun, FaMoon } from 'react-icons/fa'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button onClick={toggle} className="glass" style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '0.4rem 0.6rem', cursor: 'pointer', color: 'var(--text)' }}>
      {theme === 'dark' ? <FaMoon /> : <FaSun />}
      <div style={{ fontSize: 12, fontFamily: 'Fira Code, monospace' }}>{theme === 'dark' ? 'Dark' : 'Light'}</div>
    </button>
  )
}
