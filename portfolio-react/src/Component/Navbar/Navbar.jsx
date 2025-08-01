import { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Navbar = () => {
  const [toggle, setToggle] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleNavClick = (section) => {
    setToggle(section);
    if (isMenuOpen) {
      closeMenu();
    }
  };

  const toggleMenu = () => {
    if (isMenuOpen) {
      closeMenu();
    } else {
      setIsMenuOpen(true);
    }
  };

  const closeMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <div className='navbar' style={{ overflow: 'hidden' }}>
      <div className="navbar-container">
        <motion.div
          className="nav-left"
          initial={{ x: '-100vw' }}
          animate={{ x: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <h1><span>A</span>NJOLA</h1>
        </motion.div>

        <motion.div
          className="nav-right"
          initial={{ x: '100vw' }}
          animate={{ x: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}   
        >
          <ul>
            <li onClick={() => handleNavClick("home")}>
              <Link to='/' style={{ textDecoration: 'none', color: 'white' }}>Home</Link>
              {toggle === "home" ? <hr /> : null}
            </li>
            <li onClick={() => handleNavClick("portfolio")}>
              <Link to='/portfolio' style={{ textDecoration: 'none', color: 'white' }}>Portfolio</Link>
              {toggle === "portfolio" ? <hr /> : null}
            </li>
            <button>
              <Link to='/contact' style={{ textDecoration: 'none', color: 'black' }}>Contact Me</Link>
            </button>
          </ul>
        </motion.div>

        <div 
          className={`mobile-menu-icon ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
        >
          {isMenuOpen ? <CloseIcon fontSize="inherit" /> : <MenuIcon fontSize="inherit" />}
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          className={`mobile-menu ${isClosing ? 'closing' : ''}`}
          initial={{ opacity: 0, y: -50 }}
          animate={isClosing ? { opacity: 0, y: -50 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul>
            <li onClick={() => handleNavClick("home")}>
              <Link to='/' style={{ textDecoration: 'none', color: 'white' }}>Home</Link>
              {toggle === "home" ? <hr /> : null}
            </li>
            <li onClick={() => handleNavClick("portfolio")}>
              <Link to='/portfolio' style={{ textDecoration: 'none', color: 'white' }}>Portfolio</Link>
              {toggle === "portfolio" ? <hr /> : null}
            </li>
            <li>
              <button>
                <Link to='/contact' style={{ textDecoration: 'none', color: 'black' }}>Contact Me</Link>
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Navbar;