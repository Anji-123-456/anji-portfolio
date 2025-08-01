import './Work.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.6,
      duration: 1.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: "easeOut",
    },
  },
};

const Work = () => {
  return (
    <div className='work'>
      <motion.div
        className="work-container"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.div className="line" variants={item} />
        <motion.h1 variants={item}>Let's Work Together</motion.h1>
        <motion.p variants={item}>
          Have a project in mind? I'm just a message away. Let's build something amazing together.
        </motion.p>
        <motion.div variants={item}>
          <Link to='/contact' onClick={()=>window.scrollTo(x,y)}>
            <button className='button'>Contact Me</button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Work;
