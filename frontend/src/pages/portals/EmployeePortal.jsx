import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { BarChart3, Clock, DollarSign, User } from 'lucide-react'
import EmployeeDashboard from './employee/Dashboard'
import EmployeeSchedule from './employee/Schedule'
import EmployeeCommissions from './employee/Commissions'
import EmployeeProfile from './employee/Profile'

function EmployeePortal() {
  const sidebarItems = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      path: '/employee/dashboard',
      icon: <BarChart3 size={20} />
    },
    {
      key: 'schedule',
      label: 'My Schedule',
      path: '/employee/schedule',
      icon: <Clock size={20} />
    },
    {
      key: 'commissions',
      label: 'Commissions',
      path: '/employee/commissions',
      icon: <DollarSign size={20} />
    },
    {
      key: 'profile',
      label: 'Profile',
      path: '/employee/profile',
      icon: <User size={20} />
    }
  ]

  return (
    <div className="flex h-screen">
      <Sidebar items={sidebarItems} className="w-64 overflow-y-auto" />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="dashboard" element={<EmployeeDashboard />} />
          <Route path="schedule" element={<EmployeeSchedule />} />
          <Route path="commissions" element={<EmployeeCommissions />} />
          <Route path="profile" element={<EmployeeProfile />} />
        </Routes>
      </main>
    </div>
  )
}

export default EmployeePortal
