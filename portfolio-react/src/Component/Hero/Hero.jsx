import './Hero.css'
import { assets } from '../../assets/asset'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-container"></div>

     
      <motion.div 
        className="hero-left"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <h4 className='introduce'>introducing</h4>
        <h2>Hello</h2>
        <h1>I'm Anjola Taiwo</h1>
        <p>I’m a passionate Frontend Developer focused on building responsive and interactive 
        web experiences using React, HTML, CSS, and JavaScript.</p>
      </motion.div>

      
      <motion.div 
        className="hero-right"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut', delay: 1 }} 
      >
        <img src={assets.a1} alt="" />
      </motion.div>
    </div>
  )
}

export default Hero
