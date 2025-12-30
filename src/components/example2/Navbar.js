import {NavLink} from 'react-router-dom'
import './Navbar.css'
function Navbar(){

    return(
        <nav className='navbar'>
        <NavLink to='/' className='navlink' active >Home</NavLink>
        <NavLink to='/about' className='navlink'>About</NavLink>
        <NavLink to='/contact' className='navlink'>Contact</NavLink>
        </nav>
    )
}

export default Navbar;