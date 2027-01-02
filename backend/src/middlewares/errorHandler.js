const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.isOperational ? err.message : 'Something went wrong'

  if (err.name === 'CastError') {
    statusCode = 400
    message = `Invalid ${err.path}`
  }

  if (statusCode === 500) console.error(err)

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;