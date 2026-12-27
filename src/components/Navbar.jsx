import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-gray-300 py-6 w-full">
      <div className="flex justify-center items-center space-x-8 font-medium">
        <Link to='/' className="hover:text-white transition-colors">
          Home
        </Link>
        <Link to='/projects' className="hover:text-white transition-colors">
          Projects
        </Link>
        <Link to='/welcome' className="hover:text-white transition-colors">
          Welcome
        </Link>
        <Link to='/contact' className="hover:text-white transition-colors">
          Contact
        </Link>
        <Link to='/about' className="hover:text-white transition-colors">
          About
        </Link>
      </div>
    </nav>
  )
}

export default Navbar