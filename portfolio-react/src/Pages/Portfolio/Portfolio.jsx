import './Portfolio.css'
import { assets } from '../../assets/asset'
import { motion } from 'framer-motion'

const Portfolio = () => {
  return (
    <div className='portfolio'>
      <div className="portfolio-container">

        <motion.div
          className="port"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="port1">
            <h4 className='note'>Project1</h4>
            <h2 className='h1a'>Movie Website Portfolio</h2>
            <a href="https://anji-net-clone.netlify.app/" target='_blank' rel="noreferrer">
              <button>View Project</button>
            </a>
          </div>
          <img src={assets.project2} alt="" />
        </motion.div>

        <motion.div
          className="port"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.2, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="port1">
            <h4 className='note'>Project2</h4>
            <h2 className='h1a'>E-commerce Food Website</h2>
            <a href="https://ecommercefood-website.netlify.app/" target='_blank' rel="noreferrer">
              <button>View Project</button>
            </a>
          </div>
          <img src={assets.project1} alt="" />
        </motion.div>

        <motion.div
          className="port"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.4, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <div className="port1">
            <h4 className='note'>Project3</h4>
            <h2 className='h1a'>Hotel React Website</h2>
            <a href="https://hotel-react45.netlify.app/home" target='_blank' rel="noreferrer">
              <button>View Project</button>
            </a>
          </div>
          <img className='imgs' src={assets.project3} alt="" />
        </motion.div>

      </div>
    </div>
  )
}

export default Portfolio
