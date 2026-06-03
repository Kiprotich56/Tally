import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Scissors, Calendar, Users, TrendingUp } from 'lucide-react'

function Home() {
  const features = [
    {
      icon: <Scissors className="text-secondary" size={32} />,
      title: 'Professional Services',
      description: 'Expert haircuts and grooming services from experienced barbers'
    },
    {
      icon: <Calendar className="text-secondary" size={32} />,
      title: 'Easy Booking',
      description: 'Book appointments online with instant confirmation'
    },
    {
      icon: <Users className="text-secondary" size={32} />,
      title: 'Loyalty Program',
      description: 'Earn points on every visit and redeem exclusive rewards'
    },
    {
      icon: <TrendingUp className="text-secondary" size={32} />,
      title: 'Special Offers',
      description: 'Regular promotions and seasonal discounts for members'
    }
  ]

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-gray-800 text-white py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">Welcome to Tally's Barbershop</h1>
              <p className="text-lg text-gray-300 mb-8">
                Premium grooming services with professional barbers and modern facilities. 
                Book your appointment today and experience excellence.
              </p>
              <div className="flex space-x-4">
                <Link to="/services" className="btn-primary">
                  View Services
                </Link>
                <Link to="/register" className="btn-secondary">
                  Book Now
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1599407268637-0f4fcb009900?w=500&h=500&fit=crop" 
                alt="Barbershop" 
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary text-white py-12">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Appointment?</h2>
          <p className="text-lg mb-8">Join our community of satisfied customers</p>
          <Link to="/register" className="btn-primary">
            Get Started
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
