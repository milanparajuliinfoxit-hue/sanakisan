const { ValidationError } = require('joi')
const CustomErrorHandler = require('./CustomErrorHandler')
const { NODE_ENV } = require('../config/constant')
const logger = require('../config/winstonLoggerConfig')

const errorHandler = (err, req, res, next) => {

    //default error
    let statusCode = 500
    let data = {
        message: "Internal Server Error",
        ...(NODE_ENV == "development" && { originalMessage: err.message })
    }

    //handling validation error 
    if (err instanceof ValidationError) {
        statusCode = 400
        data = {
            message: err.message
        }
    }

    if (err instanceof CustomErrorHandler) {
        statusCode = err.status
        data = {
            message: err.message
        }
    }

    // Log every error with context: method, url, status, stack trace
    logger.error(
        `${req.method} ${req.originalUrl} - Status: ${statusCode} - ${err.message}`,
        { stack: err.stack }
    )

    res.status(statusCode).json(data)

}

module.exports = errorHandler