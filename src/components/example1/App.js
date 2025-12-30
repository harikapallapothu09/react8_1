import About from "./components/example1/About";
import Contact from "./components/example1/Contact";
import Home from "./components/example1/Home";
import { Routes, Route, Link } from 'react-router-dom';



function App() {
  return (
    <div>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />


      </Routes>


    </div>
  );
}

export default App;
