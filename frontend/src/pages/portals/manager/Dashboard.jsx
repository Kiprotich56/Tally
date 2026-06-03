import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Users, Calendar, DollarSign, TrendingUp } from 'lucide-react'

function ManagerDashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/manager/dashboard')
        setDashboardData(response.data.data)
      } catch (error) {
        toast.error('Failed to load dashboard data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <LoadingSpinner size="lg" />

  const COLORS = ['#FFA500', '#1F2937', '#10B981', '#3B82F6']

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Manager Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card title="Total Customers" className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-blue-600">{dashboardData?.totalCustomers || 0}</p>
            <Users size={40} className="text-blue-400" />
          </div>
        </Card>

        <Card title="Appointments" className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-green-600">{dashboardData?.totalAppointments || 0}</p>
            <Calendar size={40} className="text-green-400" />
          </div>
        </Card>

        <Card title="Monthly Revenue" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-purple-600">KES {dashboardData?.monthlyRevenue || 0}</p>
            <DollarSign size={40} className="text-purple-400" />
          </div>
        </Card>

        <Card title="Active Employees" className="bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-yellow-600">{dashboardData?.activeEmployees || 0}</p>
            <TrendingUp size={40} className="text-yellow-400" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {dashboardData?.revenueByService && (
          <Card title="Revenue by Service">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.revenueByService}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="service" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#FFA500" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        )}

        {dashboardData?.appointmentStatus && (
          <Card title="Appointment Status">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dashboardData.appointmentStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {dashboardData.appointmentStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        )}
      </div>

      {dashboardData?.topEmployees && (
        <Card title="Top Performing Employees">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold">Name</th>
                  <th className="px-4 py-2 text-left font-semibold">Appointments</th>
                  <th className="px-4 py-2 text-left font-semibold">Revenue</th>
                  <th className="px-4 py-2 text-left font-semibold">Rating</th>
                </tr>
              </thead>
              <tbody>
                {dashboardData.topEmployees.map((emp) => (
                  <tr key={emp.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{emp.name}</td>
                    <td className="px-4 py-2">{emp.appointmentCount}</td>
                    <td className="px-4 py-2">KES {emp.revenue}</td>
                    <td className="px-4 py-2">
                      <span className="text-yellow-500">{'★'.repeat(Math.floor(emp.rating))}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  )
}

export default ManagerDashboard
