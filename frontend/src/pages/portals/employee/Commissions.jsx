import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { DollarSign, TrendingUp } from 'lucide-react'

function EmployeeCommissions() {
  const [commissionData, setCommissionData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCommissions = async () => {
      try {
        const response = await api.get('/commissions/my-commissions')
        setCommissionData(response.data.data)
      } catch (error) {
        toast.error('Failed to load commission data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCommissions()
  }, [])

  if (loading) return <LoadingSpinner size="lg" />

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">My Commissions</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="This Month" className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-green-600">KES {commissionData?.thisMonth || 0}</p>
            <DollarSign size={40} className="text-green-400" />
          </div>
        </Card>

        <Card title="This Year" className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-blue-600">KES {commissionData?.thisYear || 0}</p>
            <TrendingUp size={40} className="text-blue-400" />
          </div>
        </Card>

        <Card title="Total Earned" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-purple-600">KES {commissionData?.totalEarned || 0}</p>
            <DollarSign size={40} className="text-purple-400" />
          </div>
        </Card>
      </div>

      <Card title="Commission Breakdown">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-semibold">Month</th>
                <th className="px-4 py-2 text-left font-semibold">Services</th>
                <th className="px-4 py-2 text-right font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {commissionData?.breakdown?.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{item.month}</td>
                  <td className="px-4 py-2">{item.serviceCount}</td>
                  <td className="px-4 py-2 text-right font-semibold">KES {item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default EmployeeCommissions
