import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LoadingSpinner from '../components/LoadingSpinner'
import useAuthStore from '../store/authStore'
import toast from 'react-hot-toast'

function Login() {
  const navigate = useNavigate()
  const { login, isLoading, error } = useAuthStore()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields')
      return
    }

    const result = await login(formData.email, formData.password)

    if (result.success) {
      toast.success('Login successful!')
      const user = result.user
      if (user.role === 'customer') {
        navigate('/customer/dashboard')
      } else if (user.role === 'employee') {
        navigate('/employee/dashboard')
      } else if (user.role === 'manager' || user.role === 'admin') {
        navigate('/manager/dashboard')
      }
    } else {
      toast.error(result.error)
    }
  }

  return (
    <>
      <Navbar />
      
      <section className="py-12 min-h-screen flex items-center">
        <div className="container max-w-md mx-auto">
          <div className="card">
            <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

            {error && (
              <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? <LoadingSpinner size="sm" /> : 'Login'}
              </button>
            </form>

            <p className="text-center mt-6 text-gray-600">
              Don't have an account?{' '}
              <Link to="/register" className="text-secondary hover:underline font-semibold">
                Register
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Login
