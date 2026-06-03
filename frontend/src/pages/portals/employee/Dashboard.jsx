import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import useAuthStore from '../../../store/authStore'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

function EmployeeDashboard() {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get('/employees/dashboard')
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

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Welcome, {user?.name}!</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card title="Total Appointments" className="bg-gradient-to-br from-blue-50 to-blue-100">
          <p className="text-4xl font-bold text-blue-600">{dashboardData?.totalAppointments || 0}</p>
        </Card>
        <Card title="This Month" className="bg-gradient-to-br from-green-50 to-green-100">
          <p className="text-4xl font-bold text-green-600">{dashboardData?.thisMonthAppointments || 0}</p>
        </Card>
        <Card title="Commission" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <p className="text-4xl font-bold text-purple-600">KES {dashboardData?.monthlyCommission || 0}</p>
        </Card>
        <Card title="Rating" className="bg-gradient-to-br from-yellow-50 to-yellow-100">
          <p className="text-4xl font-bold text-yellow-600">{dashboardData?.rating || 0}/5.0</p>
        </Card>
      </div>

      {dashboardData?.appointmentTrend && (
        <Card title="Appointment Trend" className="mb-8">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboardData.appointmentTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#FFA500" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {dashboardData?.serviceBreakdown && (
        <Card title="Service Breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboardData.serviceBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="service" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#1F2937" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  )
}

export default EmployeeDashboard
