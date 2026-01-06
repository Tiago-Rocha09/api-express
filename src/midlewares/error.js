
function errorHandler(req, res, next) {
    res.sendError = function(msg, status, data) {
        this.status(status).json({
            status,
            success: false,
            msg,
            data
        })
    }
    next()
}

export {
    errorHandler
}