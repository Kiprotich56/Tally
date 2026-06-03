import React, { useEffect, useState } from 'react'
import { Calendar, MapPin, AlertCircle } from 'lucide-react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import useAuthStore from '../../../store/authStore'

function CustomerDashboard() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get('/appointments/my-appointments')
        setAppointments(response.data.data.slice(0, 5))
      } catch (error) {
        toast.error('Failed to load appointments')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchAppointments()
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Welcome, {user?.name}!</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="Total Appointments" className="bg-gradient-to-br from-blue-50 to-blue-100">
          <p className="text-4xl font-bold text-blue-600">{appointments.length}</p>
        </Card>
        <Card title="Loyalty Points" className="bg-gradient-to-br from-green-50 to-green-100">
          <p className="text-4xl font-bold text-green-600">0</p>
        </Card>
        <Card title="Membership Status" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <p className="text-2xl font-bold text-purple-600">Active</p>
        </Card>
      </div>

      <Card title="Upcoming Appointments">
        {loading ? (
          <LoadingSpinner size="md" />
        ) : appointments.length > 0 ? (
          <div className="space-y-4">
            {appointments.map((apt) => (
              <div key={apt.id} className="border rounded-lg p-4 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-lg">{apt.service?.name}</h4>
                    <p className="text-gray-600 text-sm mt-1">
                      {apt.barber?.name}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <div className="flex items-center text-gray-600 text-sm space-x-4">
                  <div className="flex items-center space-x-1">
                    <Calendar size={16} />
                    <span>{new Date(apt.appointmentDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <AlertCircle size={16} />
                    <span>{apt.appointmentTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-8">No appointments yet</p>
        )}
      </Card>
    </div>
  )
}

export default CustomerDashboard
