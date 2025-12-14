import { motion } from 'framer-motion'

export default function SkillCard({ icon: Icon, skill, desc }) {
  return (
    <motion.div
      className="skill-card glass"
      whileHover={{ scale: 1.03, y: -6 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      title={desc}
    >
      <div style={{ fontSize: 28, width: 44, height: 44, display: 'grid', placeItems: 'center' }}>
        {Icon ? <Icon size={28} /> : null}
      </div>
      <div>
        <div style={{ fontWeight: 700 }}>{skill}</div>
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{desc}</div>
      </div>
    </motion.div>
  )
}
