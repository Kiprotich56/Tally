import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react'

function ManagerFinance() {
  const [financeData, setFinanceData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFinance = async () => {
      try {
        const response = await api.get('/finance/summary')
        setFinanceData(response.data.data)
      } catch (error) {
        toast.error('Failed to load finance data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchFinance()
  }, [])

  if (loading) return <LoadingSpinner size="lg" />

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Finance Summary</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card title="Total Revenue" className="bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-green-600">KES {financeData?.totalRevenue || 0}</p>
            <TrendingUp size={40} className="text-green-400" />
          </div>
        </Card>

        <Card title="Total Expenses" className="bg-gradient-to-br from-red-50 to-red-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-red-600">KES {financeData?.totalExpenses || 0}</p>
            <TrendingDown size={40} className="text-red-400" />
          </div>
        </Card>

        <Card title="Net Profit" className="bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-blue-600">KES {financeData?.netProfit || 0}</p>
            <DollarSign size={40} className="text-blue-400" />
          </div>
        </Card>

        <Card title="Profit Margin" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <p className="text-4xl font-bold text-purple-600">{financeData?.profitMargin || 0}%</p>
        </Card>
      </div>

      {financeData?.revenueChart && (
        <Card title="Revenue Trend" className="mb-8">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={financeData.revenueChart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#10B981" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {financeData?.expenseBreakdown && (
        <Card title="Expense Breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={financeData.expenseBreakdown}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}
    </div>
  )
}

export default ManagerFinance
