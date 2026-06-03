import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Card from '../components/Card'
import LoadingSpinner from '../components/LoadingSpinner'
import api from '../config/api'
import toast from 'react-hot-toast'

function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get('/services')
        setServices(response.data.data)
      } catch (error) {
        toast.error('Failed to load services')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchServices()
  }, [])

  return (
    <>
      <Navbar />
      
      <section className="py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-gray-600 mb-12">Professional grooming services tailored to your style</p>

          {loading ? (
            <LoadingSpinner size="lg" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <Card key={service.id} title={service.name}>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span className="font-semibold">{service.duration} mins</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Price:</span>
                      <span className="text-secondary font-bold">KES {service.price}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Services
