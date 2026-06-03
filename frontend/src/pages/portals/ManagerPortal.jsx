import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from '../../components/Sidebar'
import { BarChart3, Users, Briefcase, Package, TrendingUp, FileText, AlertCircle } from 'lucide-react'
import ManagerDashboard from './manager/Dashboard'
import ManagerAppointments from './manager/Appointments'
import ManagerEmployees from './manager/Employees'
import ManagerCommissions from './manager/Commissions'
import ManagerInventory from './manager/Inventory'
import ManagerFinance from './manager/Finance'
import ManagerReports from './manager/Reports'

function ManagerPortal() {
  const sidebarItems = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      path: '/manager/dashboard',
      icon: <BarChart3 size={20} />
    },
    {
      key: 'appointments',
      label: 'Appointments',
      path: '/manager/appointments',
      icon: <Briefcase size={20} />
    },
    {
      key: 'employees',
      label: 'Employees',
      path: '/manager/employees',
      icon: <Users size={20} />
    },
    {
      key: 'commissions',
      label: 'Commissions',
      path: '/manager/commissions',
      icon: <TrendingUp size={20} />
    },
    {
      key: 'inventory',
      label: 'Inventory',
      path: '/manager/inventory',
      icon: <Package size={20} />
    },
    {
      key: 'finance',
      label: 'Finance',
      path: '/manager/finance',
      icon: <AlertCircle size={20} />
    },
    {
      key: 'reports',
      label: 'Reports',
      path: '/manager/reports',
      icon: <FileText size={20} />
    }
  ]

  return (
    <div className="flex h-screen">
      <Sidebar items={sidebarItems} className="w-64 overflow-y-auto" />
      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="dashboard" element={<ManagerDashboard />} />
          <Route path="appointments" element={<ManagerAppointments />} />
          <Route path="employees" element={<ManagerEmployees />} />
          <Route path="commissions" element={<ManagerCommissions />} />
          <Route path="inventory" element={<ManagerInventory />} />
          <Route path="finance" element={<ManagerFinance />} />
          <Route path="reports" element={<ManagerReports />} />
        </Routes>
      </main>
    </div>
  )
}

export default ManagerPortal
