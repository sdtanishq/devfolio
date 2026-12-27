import React from 'react'

const Footer = () => {
  return (
    <footer className="absolute bottom-0 bg-gray-900 text-gray-400 py-6 w-full text-center border-t border-gray-800">
      <p className="text-sm font-medium">
        © {new Date().getFullYear()} Tanishq Shrivastava. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer