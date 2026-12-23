const errorMiddleware = (err, req, res, next) => {
    console.log("Inside Error Middleware");
    console.log(err);

    let statusCode = err.statusCode || 500
    let message = err.message || "Internal Server Error"

    if (err.name === "CastError") {
        statusCode = 400
        message = "Invalid ID format"
    }

    if (err.name === "ValidationError") {
        statusCode = 400
        message = err.message
    }

    res.status(statusCode).json({
        success: false,
        message,
        data: null
    })
}

module.exports = errorMiddleware
