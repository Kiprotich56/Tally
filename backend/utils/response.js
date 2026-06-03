export const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    message: message,
    data: data
  })
}

export const sendError = (res, message, statusCode = 400, error = null) => {
  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === 'development' && error && { error })
  })
}

export default { sendSuccess, sendError }
