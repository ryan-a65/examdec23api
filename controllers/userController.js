const users = require('../models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// register
exports.registerController = async (req, res, next) => {
    console.log("Inside register controller");
    try {
        const { username, email, password } = req.body || {}
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Username, email and password are required",
                data: null
            })
        }

        const existingUser = await users.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User Already Exists.. please login",
                data: null
            })
        }

        const encryptedPassword = await bcrypt.hash(password, 10)
        const newUser = await users.create({
            username,
            email,
            password: encryptedPassword
        })

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                _id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        })
    } catch (error) {
        next(error)
    }
}

// login
exports.loginController = async (req, res, next) => {
    console.log("Inside login controller");
    try {
        const { email, password } = req.body || {}
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
                data: null
            })
        }

        const existingUser = await users.findOne({ email })
        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email / Password",
                data: null
            })
        }

        const isPasswordMatch = await bcrypt.compare(password, existingUser.password)
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email / Password",
                data: null
            })
        }

        const token = jwt.sign({ userMail: existingUser.email }, process.env.JWTSECRET)
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: {
                    _id: existingUser._id,
                    username: existingUser.username,
                    email: existingUser.email
                },
                token
            }
        })
    } catch (error) {
        next(error)
    }
}
