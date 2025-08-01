import './Footer.css'
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-container">
        <h1><span>A</span>NJOLA</h1>
        <p>© 2025 Anjola Freelancer Portfolio. </p>
       <a href="https://github.com/" target='_blank' className='icon'> <GitHubIcon/></a>
        <a href="https://www.linkedin.com/in/anjolajesu-taiwo-649355361/" target='_blank' className='icon'> <LinkedInIcon /></a>
      </div>
    </div>
  )
}

export default Footer
