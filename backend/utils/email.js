import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

export const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: to,
      subject: subject,
      html: html
    })
    return true
  } catch (error) {
    console.error('Email send failed:', error)
    return false
  }
}

export const sendAppointmentConfirmation = async (email, appointment) => {
  const html = `
    <h2>Appointment Confirmation</h2>
    <p>Dear Customer,</p>
    <p>Your appointment has been confirmed!</p>
    <p><strong>Date:</strong> ${appointment.appointmentDate}</p>
    <p><strong>Time:</strong> ${appointment.appointmentTime}</p>
    <p><strong>Service:</strong> ${appointment.service?.name}</p>
    <p><strong>Barber:</strong> ${appointment.barber?.name}</p>
    <p>Thank you for choosing Tally's Barbershop!</p>
  `
  return sendEmail(email, 'Appointment Confirmation', html)
}

export default { sendEmail, sendAppointmentConfirmation }
