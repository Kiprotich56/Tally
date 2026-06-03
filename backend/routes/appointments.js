import express from 'express'
import Appointment from '../database/models/Appointment.js'
import Service from '../database/models/Service.js'
import User from '../database/models/User.js'
import { sendSuccess, sendError } from '../utils/response.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validateRequest, appointmentSchema } from '../middleware/validation.js'

const router = express.Router()

// Get all appointments
router.get('/', authenticate, async (req, res) => {
  try {
    const where = {}
    if (req.query.status) where.status = req.query.status

    const appointments = await Appointment.findAll({
      where,
      include: [
        { model: Service, attributes: ['id', 'name', 'price', 'duration'] },
        { model: User, as: 'customer', attributes: ['id', 'name', 'email', 'phone'] },
        { model: User, as: 'barber', attributes: ['id', 'name'] }
      ]
    })
    sendSuccess(res, appointments)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Get my appointments
router.get('/my-appointments', authenticate, async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: { customerId: req.userId },
      include: [
        { model: Service, attributes: ['id', 'name', 'price', 'duration'] },
        { model: User, as: 'barber', attributes: ['id', 'name'] }
      ],
      order: [['appointmentDate', 'DESC']]
    })
    sendSuccess(res, appointments)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Create appointment
router.post('/', authenticate, validateRequest(appointmentSchema), async (req, res) => {
  try {
    const { serviceId, barberId, appointmentDate, appointmentTime } = req.validatedData

    // Check if slot is available
    const existingAppointment = await Appointment.findOne({
      where: {
        barberId,
        appointmentDate,
        appointmentTime,
        status: { [Op.ne]: 'cancelled' }
      }
    })

    if (existingAppointment) {
      return sendError(res, 'Time slot not available', 400)
    }

    const service = await Service.findByPk(serviceId)
    if (!service) {
      return sendError(res, 'Service not found', 404)
    }

    const appointment = await Appointment.create({
      customerId: req.userId,
      barberId,
      serviceId,
      appointmentDate,
      appointmentTime,
      totalAmount: service.price,
      status: 'pending'
    })

    sendSuccess(res, appointment, 'Appointment booked successfully', 201)
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Update appointment
router.put('/:id', authenticate, async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id)
    if (!appointment) {
      return sendError(res, 'Appointment not found', 404)
    }

    await appointment.update(req.body)
    sendSuccess(res, appointment, 'Appointment updated successfully')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

// Cancel appointment
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id)
    if (!appointment) {
      return sendError(res, 'Appointment not found', 404)
    }

    appointment.status = 'cancelled'
    await appointment.save()
    sendSuccess(res, null, 'Appointment cancelled successfully')
  } catch (error) {
    sendError(res, error.message, 500, error)
  }
})

export default router
