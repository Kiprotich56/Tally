import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import 'express-async-errors'
import sequelize from './database/connection.js'
import errorHandler from './middleware/errorHandler.js'

// Routes
import authRoutes from './routes/auth.js'
import userRoutes from './routes/users.js'
import serviceRoutes from './routes/services.js'
import appointmentRoutes from './routes/appointments.js'
import employeeRoutes from './routes/employees.js'
import attendanceRoutes from './routes/attendance.js'
import serviceRecordRoutes from './routes/serviceRecords.js'
import commissionRoutes from './routes/commissions.js'
import payrollRoutes from './routes/payroll.js'
import leaveRoutes from './routes/leave.js'
import galleryRoutes from './routes/gallery.js'
import reviewRoutes from './routes/reviews.js'
import loyaltyRoutes from './routes/loyalty.js'
import inventoryRoutes from './routes/inventory.js'
import paymentRoutes from './routes/payments.js'
import financeRoutes from './routes/finance.js'
import notificationRoutes from './routes/notifications.js'
import reportRoutes from './routes/reports.js'
import auditRoutes from './routes/auditLogs.js'

dotenv.config()

const app = express()

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))
app.use(morgan('combined'))
app.use(express.json())
app.use(express.urlencoded({ limit: '10mb', extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/appointments', appointmentRoutes)
app.use('/api/employees', employeeRoutes)
app.use('/api/attendance', attendanceRoutes)
app.use('/api/service-records', serviceRecordRoutes)
app.use('/api/commissions', commissionRoutes)
app.use('/api/payroll', payrollRoutes)
app.use('/api/leave', leaveRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/loyalty', loyaltyRoutes)
app.use('/api/inventory', inventoryRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/finance', financeRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/audit-logs', auditRoutes)
app.use('/api/manager', employeeRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Error handler
app.use(errorHandler)

// Database sync and server start
const PORT = process.env.PORT || 5000

sequelize.authenticate()
  .then(() => {
    console.log('Database connected successfully')
    return sequelize.sync({ alter: false })
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('Database connection failed:', error.message)
    process.exit(1)
  })

export default app
