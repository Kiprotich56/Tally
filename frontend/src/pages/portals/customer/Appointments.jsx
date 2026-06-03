import React, { useState, useEffect } from 'react'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'

function CustomerAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [services, setServices] = useState([])
  const [barbers, setBarbers] = useState([])
  const [formData, setFormData] = useState({
    serviceId: '',
    barberId: '',
    appointmentDate: '',
    appointmentTime: ''
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [aptRes, servRes, barbRes] = await Promise.all([
        api.get('/appointments/my-appointments'),
        api.get('/services'),
        api.get('/employees?role=barber')
      ])
      setAppointments(aptRes.data.data)
      setServices(servRes.data.data)
      setBarbers(barbRes.data.data)
    } catch (error) {
      toast.error('Failed to load data')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/appointments', formData)
      toast.success('Appointment booked successfully!')
      setShowForm(false)
      setFormData({ serviceId: '', barberId: '', appointmentDate: '', appointmentTime: '' })
      fetchData()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment')
    }
  }

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await api.put(`/appointments/${id}`, { status: 'cancelled' })
        toast.success('Appointment cancelled')
        fetchData()
      } catch (error) {
        toast.error('Failed to cancel appointment')
      }
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">My Appointments</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-secondary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Book Appointment</span>
        </button>
      </div>

      {showForm && (
        <Card title="Book New Appointment" className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Service</label>
                <select
                  value={formData.serviceId}
                  onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                  className="input"
                  required
                >
                  <option value="">Select Service</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Barber</label>
                <select
                  value={formData.barberId}
                  onChange={(e) => setFormData({ ...formData, barberId: e.target.value })}
                  className="input"
                  required
                >
                  <option value="">Select Barber</option>
                  {barbers.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="date"
                  value={formData.appointmentDate}
                  onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <input
                  type="time"
                  value={formData.appointmentTime}
                  onChange={(e) => setFormData({ ...formData, appointmentTime: e.target.value })}
                  className="input"
                  required
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <button type="submit" className="btn-primary">
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn bg-gray-300 text-gray-800 hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="space-y-4">
          {appointments.map((apt) => (
            <Card key={apt.id}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{apt.service?.name}</h3>
                  <p className="text-gray-600">Barber: {apt.barber?.name}</p>
                  <p className="text-gray-600">
                    {new Date(apt.appointmentDate).toLocaleDateString()} at {apt.appointmentTime}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    apt.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {apt.status}
                  </span>
                  {apt.status === 'confirmed' && (
                    <button
                      onClick={() => handleCancel(apt.id)}
                      className="text-danger hover:text-red-700"
                    >
                      <Trash2 size={20} />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomerAppointments
