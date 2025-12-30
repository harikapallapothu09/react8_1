
import Home from './components/example2/Home'
import About from './components/example2/About'
import Contact from './components/example2/Contact'
import Navbar from './components/example2/Navbar'
import PagenotFound from './components/example2/PagenotFound'
import {Routes, Route} from 'react-router-dom'


function App(){


    return(
        <>
        <div>
        <Navbar />
        <Routes>
          <Route path='/' element= {<Home/>} />
          <Route path='/about' element= {<About/>} />
          <Route path='/contact' element= {<Contact/>} />

          <Route path='*' element= {<PagenotFound/>} />
        </Routes>

        </div>
        </>
    )
}


export default App;