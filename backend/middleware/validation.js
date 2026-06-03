import Joi from 'joi'

export const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body)

    if (error) {
      return res.status(400).json({
        message: error.details[0].message
      })
    }

    req.validatedData = value
    next()
  }
}

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
})

export const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('customer', 'employee').default('customer')
})

export const appointmentSchema = Joi.object({
  serviceId: Joi.string().uuid().required(),
  barberId: Joi.string().uuid().required(),
  appointmentDate: Joi.date().required(),
  appointmentTime: Joi.string().pattern(/^\d{2}:\d{2}$/).required()
})

export default { validateRequest }
