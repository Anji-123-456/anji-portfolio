import About from '../../Component/About/About'
import Hero from '../../Component/Hero/Hero'
import Info from '../../Component/Info/Info'
import Project from '../../Component/Project/Project'
import Work from '../../Component/Work/Work'
import './Home.css'
const Home = () => {
  return (
    <div className="home">
      <Hero/>
      <About/>
      <Project/>
      <Info/>
      <Work/>
    </div>
  )
}

export default Home
