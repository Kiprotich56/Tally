import express from 'express'
import Employee from '../database/models/Employee.js'
import User from '../database/models/User.js'
import Appointment from '../database/models/Appointment.js'
import Commission from '../database/models/Commission.js'
import Service from '../database/models/Service.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all employees
router.get('/', authenticate, async (req, res) => {
  try {
    const employees = await Employee.findAll({
      include: {
        model: User,
        attributes: ['id', 'name', 'email', 'phone', 'role']
      }
    })
    sendSuccess(res, employees)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get employee dashboard
router.get('/dashboard', authenticate, authorize(['employee']), async (req, res) => {
  try {
    const employee = await Employee.findOne({
      where: { userId: req.userId }
    })

    if (!employee) {
      return sendError(res, 'Employee not found', 404)
    }

    const month = new Date().toISOString().substring(0, 7)

    const totalAppointments = await Appointment.count({
      where: { barberId: employee.userId }
    })

    const thisMonthAppointments = await Appointment.count({
      where: {
        barberId: employee.userId,
        appointmentDate: { [Op.like]: `${month}%` }
      }
    })

    const commission = await Commission.findOne({
      where: {
        employeeId: employee.id,
        month
      }
    })

    sendSuccess(res, {
      totalAppointments,
      thisMonthAppointments,
      monthlyCommission: commission?.commissionAmount || 0,
      rating: employee.rating
    })
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get manager dashboard
router.get('/dashboard', authenticate, authorize(['manager', 'admin']), async (req, res) => {
  try {
    const totalCustomers = await User.count({ where: { role: 'customer' } })
    const totalAppointments = await Appointment.count()
    const monthlyRevenue = await Appointment.sum('totalAmount', {
      where: {
        appointmentDate: { [Op.like]: `${new Date().toISOString().substring(0, 7)}%` }
      }
    })
    const activeEmployees = await User.count({ where: { role: 'employee', isActive: true } })

    const topEmployees = await User.findAll({
      attributes: ['id', 'name'],
      where: { role: 'employee' },
      include: {
        model: Appointment,
        as: 'barber',
        attributes: [],
        required: false
      },
      raw: true,
      limit: 5
    })

    sendSuccess(res, {
      totalCustomers,
      totalAppointments,
      monthlyRevenue: monthlyRevenue || 0,
      activeEmployees,
      topEmployees
    })
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
