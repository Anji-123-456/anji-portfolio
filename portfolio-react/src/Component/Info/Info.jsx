import './Info.css';
import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';

const CountUp = ({ target, duration = 1500 }) => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const increment = target / (duration / 16);
    const interval = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(interval);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}</span>;
};


const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5,
      ease: 'easeOut'
    }
  })
};

const Info = () => {
  return (
    <div className='info'>
      <div className="info-container">
        <div className="stats-container">
          {[{ count: 10, label: "Happy Clients" },
            { count: 15, label: "Projects Done" },
            { count: 5, label: "Team Members" },
            { count: 3, label: "Years Experience" }]
            .map((item, i) => (
              <motion.div
                key={i}
                className="stat-box"
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={containerVariants}
              >
                <h2><CountUp target={item.count} /></h2>
                <p>{item.label}</p>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Info;
