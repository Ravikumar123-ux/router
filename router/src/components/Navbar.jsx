import React from 'react'
import './Navbar.css'
import { Link,NavLink } from 'react-router-dom'
// import Home from './Home.jsx'
// import About from './About.jsx'
// import Dashbord from './Dashbord.js'
// import Notfound from'./Notfound.jsx'

import './Navbar.css';


function Navbar() {
  return (
    <div>
        
            <ul>
                <li>
                <NavLink to="/" className={({isActive})=> (isActive?'active':"")}></NavLink>
                </li>
                <li>
                <NavLink to="/About" className={({isActive})=> (isActive?'active':"")}></NavLink>
                </li>
                <li>
                <NavLink to="/Dashboard" className={({isActive})=> (isActive?'active':"")}></NavLink> 

                </li>
                <li> <NavLink to="/Home" className={({isActive})=>(isActive?'active':"")}></NavLink></li>
            </ul>
        
    </div>
  )
}

export default Navbar