const errorHandler = (error, req, res, next) => {
  console.error('Error:', error)

  const statusCode = error.statusCode || 500
  const message = error.message || 'Internal server error'

  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  })
}

export default errorHandler
