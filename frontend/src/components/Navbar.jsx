import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, LogOut } from 'lucide-react'
import useAuthStore from '../store/authStore'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, logout } = useAuthStore()

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="container">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-secondary">
            Tally's
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-secondary transition">Home</Link>
            <Link to="/services" className="hover:text-secondary transition">Services</Link>
            <Link to="/gallery" className="hover:text-secondary transition">Gallery</Link>
            {!user ? (
              <>
                <Link to="/login" className="hover:text-secondary transition">Login</Link>
                <Link to="/register" className="btn-secondary">Register</Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <span>{user.name}</span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 hover:text-secondary transition"
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block py-2 hover:text-secondary">Home</Link>
            <Link to="/services" className="block py-2 hover:text-secondary">Services</Link>
            <Link to="/gallery" className="block py-2 hover:text-secondary">Gallery</Link>
            {!user ? (
              <>
                <Link to="/login" className="block py-2 hover:text-secondary">Login</Link>
                <Link to="/register" className="block py-2 btn-secondary">Register</Link>
              </>
            ) : (
              <>
                <span className="block py-2">{user.name}</span>
                <button
                  onClick={logout}
                  className="block w-full text-left py-2 hover:text-secondary transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
