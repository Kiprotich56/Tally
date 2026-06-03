import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { Gift, TrendingUp } from 'lucide-react'

function CustomerLoyalty() {
  const [loyaltyData, setLoyaltyData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLoyalty = async () => {
      try {
        const response = await api.get('/loyalty/my-points')
        setLoyaltyData(response.data.data)
      } catch (error) {
        toast.error('Failed to load loyalty data')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchLoyalty()
  }, [])

  if (loading) return <LoadingSpinner size="lg" />

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Loyalty Program</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card title="Total Points" className="bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-purple-600">{loyaltyData?.totalPoints || 0}</p>
            <TrendingUp size={40} className="text-purple-400" />
          </div>
        </Card>

        <Card title="Available Rewards" className="bg-gradient-to-br from-orange-50 to-orange-100">
          <div className="flex items-center justify-between">
            <p className="text-4xl font-bold text-orange-600">{loyaltyData?.availableRewards || 0}</p>
            <Gift size={40} className="text-orange-400" />
          </div>
        </Card>
      </div>

      <Card title="How It Works">
        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center font-bold">1</div>
            <div>
              <h4 className="font-semibold">Earn Points</h4>
              <p className="text-gray-600">Earn 1 point for every 100 KES spent</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center font-bold">2</div>
            <div>
              <h4 className="font-semibold">Accumulate</h4>
              <p className="text-gray-600">Points never expire and accumulate over time</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center font-bold">3</div>
            <div>
              <h4 className="font-semibold">Redeem</h4>
              <p className="text-gray-600">Redeem points for discounts and exclusive offers</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default CustomerLoyalty
