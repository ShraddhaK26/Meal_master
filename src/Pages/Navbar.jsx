import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'  // correct relative path

const Navbar = () => {
  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400">
      
      {/* Logo */}
      <img 
        className="w-44 cursor-pointer" 
        src={assets.logo} 
        alt="Logo" 
      />

      {/* Navigation Menu */}
      <ul className="hidden md:flex items-start gap-5 font-medium">
        <NavLink to="/" className="relative group">
          <li className="py-1">HOME</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden group-hover:block"/>
        </NavLink>

        <NavLink to="/about" className="relative group">
          <li className="py-1">ABOUT</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden group-hover:block"/>
        </NavLink>

        <NavLink to="/contact" className="relative group">
          <li className="py-1">CONTACT</li>
          <hr className="border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden group-hover:block"/>
        </NavLink>
      </ul>
    </div>
  )
}

export default Navbar
