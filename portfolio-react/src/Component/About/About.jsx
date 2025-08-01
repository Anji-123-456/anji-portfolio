import './About.css';
import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import JavascriptIcon from '@mui/icons-material/Javascript';
import CodeIcon from '@mui/icons-material/Code';
import { motion } from 'framer-motion';

const leftVariant = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const rightVariant = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.8, 
      duration: 1.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const About = () => {
  return (
    <div className='about'>
      <motion.div
        className="about-left"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={leftVariant}
      >
        <div className="about-top">
          <div className="top1">
            <div className="icons">
              <HtmlIcon className='icon' />
            </div>
            <h2 className='h2'>Html</h2>
            <p>
              I specialize in writing clean, semantic HTML to ensure well-structured, 
              accessible web content that follows modern web standards.
            </p>
          </div>

          <div className="top2">
            <div className="icons">
              <CssIcon className='icon' />
            </div>
            <h2 className='h2'>CSS</h2>
            <p>
              I use modern CSS techniques including Flexbox, Grid, and responsive 
              design principles to build visually engaging and adaptable user interfaces.
            </p>
          </div>
        </div>

        <div className="about-bottom">
          <div className="top1">
            <div className="icons">
              <JavascriptIcon className='icon' />
            </div>
            <h2 className='h2'>Javascript</h2>
            <p>
              I specialize in writing clean, modular JavaScript to create interactive 
              and dynamic functionality that enhances user experience and performance.
            </p>
          </div>

          <div className="top2">
            <div className="icons">
              <CodeIcon className='icon' />
            </div>
            <h2 className='h2'>React</h2>
            <p>
              I use modern React practices including hooks, components, and state management 
              to build scalable, responsive, and maintainable user interfaces.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="about-right"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={rightVariant}
      >
        <h4 className='skill'>My Skills</h4>
        <h2>Why Hire me For next Project?</h2>
        <p>
          I combine clean, responsive design with efficient, maintainable code,
          ensuring your project not only looks great but performs flawlessly across devices. 
          With a strong grasp of frontend tools and a passion for user experience, 
          I’m committed to delivering high-quality results on time.
        </p>
        <button>Download CV</button>
      </motion.div>
    </div>
  );
};

export default About;
