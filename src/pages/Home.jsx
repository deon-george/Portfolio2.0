import Hero from '../components/Hero'
import SkillCard from '../components/SkillCard'
import { FaReact, FaJsSquare, FaHtml5, FaCss3Alt, FaPython } from 'react-icons/fa'
import { SiTensorflow, SiPytorch } from 'react-icons/si'

export default function Home(){
  const skills = [
    { skill: 'React.js', icon: FaReact, desc: 'SPA, hooks, router' },
    { skill: 'JavaScript', icon: FaJsSquare, desc: 'ES6+, DOM' },
    { skill: 'HTML5', icon: FaHtml5, desc: 'Semantic markup' },
    { skill: 'CSS3', icon: FaCss3Alt, desc: 'Layouts & animations' },
    { skill: 'Python', icon: FaPython, desc: 'Scripting & data' },
    { skill: 'AI & ML', icon: SiTensorflow, desc: 'Models & pipelines' },
  ]

  return (
    <>
      <Hero />
      <div className="container">
        <h2 style={{color:'var(--accent)'}}>Skills</h2>
        <div className="skills-wrapper" style={{marginTop:8}}>
          {skills.map(s => <SkillCard key={s.skill} icon={s.icon} skill={s.skill} desc={s.desc} />)}
        </div>
      </div>
    </>
  )
}
