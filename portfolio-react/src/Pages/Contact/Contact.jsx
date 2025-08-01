import './Contact.css'
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailIcon from '@mui/icons-material/Email';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <div className='contact'>
      <div className="contact-container">
        
   
        <motion.div 
          className="contact-1"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <h4 className='con'>Contact Me</h4>
          <h2>Get In Touch With Me</h2>
          <p className='p'>
            I'm always open to discussing new projects, creative ideas, 
            or opportunities to collaborate.
          </p>

          <div className="call">
            <div className="phone">
              <div className="icon-2">
                <LocalPhoneIcon className='iconic' />
              </div>
              <div className="phone1">
                <h2>Phone</h2>
                <p>08139362325</p>
                <p>09110338988</p>
              </div>
            </div>

            <div className="email">
              <div className="icon-2">
                <EmailIcon className='iconic' />
              </div>
              <div className="email1">
                <h2>Email</h2>
                <p>taiwoanjolajesu@gmail.com</p>
                <p>anji.biu.edu@gmail.com</p>
              </div>
            </div>
          </div>
        </motion.div>

      
        <motion.div 
          className="contact-2"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: 'easeOut' }}
        >
          <div className="input">
            <input type="text" placeholder='Full Name' />
            <input type="email" placeholder='Email' />
          </div>
          <textarea placeholder='Message' rows={6}></textarea>
          <br />
          <button>Send To Me</button>
        </motion.div>

      </div>
    </div>
  )
}

export default Contact
