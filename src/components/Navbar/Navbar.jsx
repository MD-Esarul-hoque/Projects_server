import React from 'react'
import '../Navbar/Navbar.css'
import {assets} from '../../assets/assets'

const Navbar = () => {
  return (
    <div>
    <div className='navbar'>
        <div>

        <img className='logo' src={assets.logo} alt="" srcset="" />
        <h5>Admin Panel</h5>
        </div>
        <img className='profile' src={assets.profile_image} alt="" srcset="" />
   
    </div>
    
    </div>
      
    
  )
}

export default Navbar
