import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { Calendar, User, Gift, Star } from 'lucide-react'
import CustomerDashboard from './customer/Dashboard'
import CustomerAppointments from './customer/Appointments'
import CustomerProfile from './customer/Profile'
import CustomerLoyalty from './customer/Loyalty'

function CustomerPortal() {
  const sidebarItems = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      path: '/customer/dashboard',
      icon: <User size={20} />
    },
    {
      key: 'appointments',
      label: 'Appointments',
      path: '/customer/appointments',
      icon: <Calendar size={20} />
    },
    {
      key: 'loyalty',
      label: 'Loyalty Program',
      path: '/customer/loyalty',
      icon: <Gift size={20} />
    },
    {
      key: 'profile',
      label: 'Profile',
      path: '/customer/profile',
      icon: <Star size={20} />
    }
  ]

  return (
    <div className="flex h-screen">
      <Sidebar items={sidebarItems} className="w-64 overflow-y-auto" />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="dashboard" element={<CustomerDashboard />} />
          <Route path="appointments" element={<CustomerAppointments />} />
          <Route path="loyalty" element={<CustomerLoyalty />} />
          <Route path="profile" element={<CustomerProfile />} />
        </Routes>
      </main>
    </div>
  )
}

export default CustomerPortal
