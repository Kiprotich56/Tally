import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function NotFound() {
  return (
    <>
      <Navbar />
      
      <section className="py-20 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <p className="text-2xl text-gray-600 mb-8">Page Not Found</p>
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default NotFound
