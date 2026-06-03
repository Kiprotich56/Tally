import React, { useEffect, useState } from 'react'
import Card from '../../../components/Card'
import LoadingSpinner from '../../../components/LoadingSpinner'
import api from '../../../config/api'
import toast from 'react-hot-toast'
import { Plus, Edit2, Trash2, AlertTriangle } from 'lucide-react'

function ManagerInventory() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    quantity: '',
    reorderLevel: '',
    price: '',
    supplier: ''
  })

  useEffect(() => {
    fetchInventory()
  }, [])

  const fetchInventory = async () => {
    try {
      setLoading(true)
      const response = await api.get('/inventory')
      setItems(response.data.data)
    } catch (error) {
      toast.error('Failed to load inventory')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/inventory', formData)
      toast.success('Item added successfully')
      setShowForm(false)
      setFormData({ name: '', sku: '', quantity: '', reorderLevel: '', price: '', supplier: '' })
      fetchInventory()
    } catch (error) {
      toast.error('Failed to add item')
    }
  }

  const lowStockItems = items.filter(item => item.quantity <= item.reorderLevel)

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Inventory</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-secondary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Add Item</span>
        </button>
      </div>

      {lowStockItems.length > 0 && (
        <Card className="mb-8 bg-yellow-50 border-2 border-yellow-200">
          <div className="flex items-center space-x-2 text-yellow-800">
            <AlertTriangle size={24} />
            <span className="font-semibold">{lowStockItems.length} items have low stock</span>
          </div>
        </Card>
      )}

      {showForm && (
        <Card title="Add New Item" className="mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Item Name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                required
              />
              <input
                type="text"
                name="sku"
                placeholder="SKU"
                value={formData.sku}
                onChange={handleChange}
                className="input"
              />
              <input
                type="number"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="input"
                required
              />
              <input
                type="number"
                name="reorderLevel"
                placeholder="Reorder Level"
                value={formData.reorderLevel}
                onChange={handleChange}
                className="input"
              />
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="input"
              />
              <input
                type="text"
                name="supplier"
                placeholder="Supplier"
                value={formData.supplier}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div className="flex space-x-4">
              <button type="submit" className="btn-primary">
                Add Item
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
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold">Name</th>
                  <th className="px-4 py-2 text-left font-semibold">SKU</th>
                  <th className="px-4 py-2 text-left font-semibold">Quantity</th>
                  <th className="px-4 py-2 text-left font-semibold">Reorder Level</th>
                  <th className="px-4 py-2 text-left font-semibold">Price</th>
                  <th className="px-4 py-2 text-left font-semibold">Supplier</th>
                  <th className="px-4 py-2 text-left font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className={item.quantity <= item.reorderLevel ? 'bg-yellow-50' : ''}>
                    <td className="px-4 py-2">{item.name}</td>
                    <td className="px-4 py-2">{item.sku}</td>
                    <td className="px-4 py-2">{item.quantity}</td>
                    <td className="px-4 py-2">{item.reorderLevel}</td>
                    <td className="px-4 py-2">KES {item.price}</td>
                    <td className="px-4 py-2">{item.supplier}</td>
                    <td className="px-4 py-2">
                      <span className={item.quantity <= item.reorderLevel ? 'badge-warning' : 'badge-success'}>
                        {item.quantity <= item.reorderLevel ? 'Low Stock' : 'In Stock'}
                      </span>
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

export default ManagerInventory
