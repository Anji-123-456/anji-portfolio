import Navbar from "./Component/Navbar/Navbar"
import {Route,Routes} from 'react-router-dom'
import Home from './Pages/Home/Home'
import Portfolio from './Pages/Portfolio/Portfolio'
import Contact from './Pages/Contact/Contact'
import Footer from "./Component/Footer/Footer"
const App = () => {
  return (
   <>
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/portfolio' element={<Portfolio/>}/>
          <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </div>
   </>
  )
}

export default App
