import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { Download, FileText } from 'lucide-react'

function ManagerReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/reports')
        setReports(response.data.data)
      } catch (error) {
        toast.error('Failed to load reports')
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const handleDownload = (reportId) => {
    toast.success('Report downloaded successfully')
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Reports</h1>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <Card key={report.id}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <FileText size={32} className="text-secondary" />
                  <div>
                    <h3 className="font-semibold text-lg">{report.title}</h3>
                    <p className="text-sm text-gray-600">{report.type}</p>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">{report.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {new Date(report.createdAt).toLocaleDateString()}
                </span>
                <button
                  onClick={() => handleDownload(report.id)}
                  className="flex items-center space-x-2 text-secondary hover:text-yellow-600"
                >
                  <Download size={20} />
                  <span>Download</span>
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default ManagerReports
