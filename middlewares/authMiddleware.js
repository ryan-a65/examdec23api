const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    console.log("Inside Authentication Middleware");
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(" ")[1]

    if (token) {
        try {
            const jwtResponse = jwt.verify(token, process.env.JWTSECRET)
            req.payload = jwtResponse.userMail
            next()
        } catch (error) {
            res.status(401).json({
                success: false,
                message: "Invalid Token...Please login",
                data: null
            })
        }
    } else {
        res.status(401).json({
            success: false,
            message: "Authorization failed...Token Missing",
            data: null
        })
    }
}

module.exports = authMiddleware
