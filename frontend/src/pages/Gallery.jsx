import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LoadingSpinner from '../components/LoadingSpinner'
import api from '../config/api'
import toast from 'react-hot-toast'

function Gallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await api.get('/gallery')
        setImages(response.data.data)
      } catch (error) {
        toast.error('Failed to load gallery')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchGallery()
  }, [])

  return (
    <>
      <Navbar />
      
      <section className="py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Gallery</h1>
          <p className="text-gray-600 mb-12">Check out our latest work and customer transformations</p>

          {loading ? (
            <LoadingSpinner size="lg" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="relative overflow-hidden rounded-lg shadow-lg cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition duration-300"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.title}
              className="w-full rounded-lg"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-black text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-800"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Gallery
