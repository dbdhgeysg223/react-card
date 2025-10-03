import React from 'react'
import { Link } from 'react-router-dom'

const Card = ({ heading, para, page }) => {
  return (
    <div className="bg-white rounded-xl shadow p-5 w-80 transition">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{heading}</h2>
      <p className="text-gray-600 mb-4">{para}</p>
      
      <Link 
        to={page} 
        className="px-4 py-2 bg-black text-white rounded hover:bg-black/70 transition"
      >
        Click Now
      </Link>
    </div>
  )
}

export default Card

