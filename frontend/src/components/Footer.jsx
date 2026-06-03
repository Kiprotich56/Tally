import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white mt-12">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Tally's</h3>
            <p className="text-gray-300">Premium barbershop services with professional staff and modern facilities.</p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone size={18} />
                <span>+254 123 456 789</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={18} />
                <span>info@tallys.co.ke</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hours</h4>
            <div className="space-y-2 text-gray-300">
              <div>Mon - Fri: 9:00 AM - 7:00 PM</div>
              <div>Saturday: 9:00 AM - 6:00 PM</div>
              <div>Sunday: 10:00 AM - 5:00 PM</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 hover:text-secondary">Home</a>
              <a href="/services" className="block text-gray-300 hover:text-secondary">Services</a>
              <a href="/gallery" className="block text-gray-300 hover:text-secondary">Gallery</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {currentYear} Tally's Barbershop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
