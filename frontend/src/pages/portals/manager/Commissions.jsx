import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'

function ManagerCommissions() {
  const [commissions, setCommissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    fetchCommissions()
  }, [])

  const fetchCommissions = async () => {
    try {
      setLoading(true)
      const response = await api.get('/commissions')
      setCommissions(response.data.data.commissions)
      setSummary(response.data.data.summary)
    } catch (error) {
      toast.error('Failed to load commissions')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Commission Management</h1>

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card title="Total Commissions" className="bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-4xl font-bold text-blue-600">KES {summary.totalCommissions}</p>
          </Card>
          <Card title="Average Commission" className="bg-gradient-to-br from-green-50 to-green-100">
            <p className="text-4xl font-bold text-green-600">KES {summary.averageCommission}</p>
          </Card>
          <Card title="Highest Commission" className="bg-gradient-to-br from-purple-50 to-purple-100">
            <p className="text-4xl font-bold text-purple-600">KES {summary.highestCommission}</p>
          </Card>
        </div>
      )}

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold">Employee</th>
                  <th className="px-4 py-2 text-left font-semibold">Month</th>
                  <th className="px-4 py-2 text-left font-semibold">Services</th>
                  <th className="px-4 py-2 text-left font-semibold">Revenue</th>
                  <th className="px-4 py-2 text-left font-semibold">Commission %</th>
                  <th className="px-4 py-2 text-left font-semibold">Amount</th>
                </tr>
              </thead>
              <tbody>
                {commissions.map((comm) => (
                  <tr key={comm.id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-2">{comm.employee?.name}</td>
                    <td className="px-4 py-2">{comm.month}</td>
                    <td className="px-4 py-2">{comm.serviceCount}</td>
                    <td className="px-4 py-2">KES {comm.totalRevenue}</td>
                    <td className="px-4 py-2">{comm.commissionPercentage}%</td>
                    <td className="px-4 py-2 font-semibold">KES {comm.commissionAmount}</td>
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

export default ManagerCommissions
