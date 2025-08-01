import './Project.css'
import { assets } from '../../assets/asset'
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';

const ProjectSection = ({ children }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={controls}
      transition={{ duration: 1 }}
    >
      {children}
    </motion.div>
  );
};

const Project = () => {
  return (
    <div className='project'>
      <div className="text">
        <h1 className='h1'>My Projects</h1>
      </div>

      <ProjectSection>
        <div className="projects">
          <div className="info">
            <h4 className='h4'>Project1</h4>
            <h2>Movie Website</h2>
            <p>A React app for browsing and searching movies using the TMDB API. 
              It features a clean, responsive UI, dynamic routing with React Router,
              and Firebase authentication for login. Movies display posters, 
              ratings, and summaries for a smooth user experience.</p>
          </div>
          <div className="scroll-preview-container">
            <motion.img
              src={assets.project2}
              alt=""
              whileHover={{ y: "-25%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="scroll-image"
            />
          </div>
        </div>
      </ProjectSection>

      <ProjectSection>
        <div className="projectss">
          <div className="scroll-preview-container">
            <motion.img
              src={assets.project1}
              alt=""
              whileHover={{ y: "-46%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
              className="scroll-image"
            />
          </div>
          <div className="info">
            <h4 className='h4'>Project2</h4>
            <h2>E-commerce Food Website</h2>
            <p>A React app for exploring and ordering food from various categories.  
              It features a clean, responsive UI, state management using Context API,  
              dynamic routing with React Router, and organized menu filtering.  
              Users can view dish images, prices, and descriptions for a smooth experience.</p>
          </div>
        </div>
      </ProjectSection>

      <ProjectSection>
        <div className="projects">
          <div className="info">
            <h4 className='h4'>Project3</h4>
            <h2>Hotel Website</h2>
            <p>A React app for exploring and booking hotels 
            with a modern, animated interface powered by Framer Motion.
           It features a clean, responsive UI, smooth page transitions, dynamic routing with
            React Router. Each hotel displays images, and descriptions for a seamless 
            and engaging user experience.
</p>
          </div>
          <div className="scroll-preview-container">
            <motion.img
              src={assets.project3}
              alt=""
              whileHover={{ y: "-75%" }}
              transition={{ duration: 6, ease: "easeInOut" }}
              className="scroll-image"
            />
          </div>
        </div>
      </ProjectSection>

    </div>
  )
}

export default Project
