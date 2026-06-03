import React, { useEffect, useState } from 'react'
import Calendar from 'react-calendar'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import 'react-calendar/dist/Calendar.css'

function EmployeeSchedule() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedDate, setSelectedDate] = useState(new Date())

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const response = await api.get('/employees/schedule', {
          params: {
            date: selectedDate.toISOString().split('T')[0]
          }
        })
        setAppointments(response.data.data)
      } catch (error) {
        toast.error('Failed to load schedule')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchSchedule()
  }, [selectedDate])

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">My Schedule</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card title="Calendar">
          <Calendar value={selectedDate} onChange={setSelectedDate} />
        </Card>

        <div className="md:col-span-2">
          <Card title={`Appointments for ${selectedDate.toDateString()}`}>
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
                          Customer: {apt.customer?.name}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {apt.appointmentTime}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">Duration: {apt.service?.duration} mins</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No appointments scheduled</p>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

export default EmployeeSchedule
