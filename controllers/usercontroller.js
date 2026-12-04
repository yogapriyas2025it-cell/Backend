let Users = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail = require('../utils/gmail')

// SIGNUP
let signup = async (req, res) => {
    try {
        const { username, password, email, role } = req.body

        if (!username || !password || !email || !role) {
            return res.status(400).json({ msg: "missing fields" })
        }

        let userfound = await Users.findOne({ username })

        if (userfound) {
            return res.status(409).json({ msg: "user already exist" })
        }

        let hashedpassword = await bcrypt.hash(password, 10)

        await Users.create({
            username,
            password: hashedpassword,
            email,
            role
        })

        res.status(201).json({ msg: "Registration successful" })

        try {
            await sendemail(email, username)
        } catch (emailError) {
            console.log("Email error:", emailError.message)
        }

    } catch (error) {
        console.log(error)
        if (!res.headersSent) {
            res.status(500).json({ msg: error.message })
        }
    }
}


// SIGNIN
let signin = async (req, res) => {
    try {
        const { username, password } = req.body

        if (!username || !password) {
            return res.status(400).json({ msg: "missing fields" })
        }

        let userfound = await Users.findOne({ username })

        if (!userfound) {
            return res.status(404).json({ msg: "user not found" })
        }

        let isMatch = await bcrypt.compare(password, userfound.password)

        if (!isMatch) {
            return res.status(401).json({ msg: "invalid password" })
        }

        let token = jwt.sign(
            { id: userfound._id, role: userfound.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        res.status(200).json({
            msg: "login successful",
            token
        })

    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


// DELETE USER
let deleteuser = async (req, res) => {
    try {
        let user = await Users.findByIdAndDelete(req.params.id)

        if (!user) {
            return res.status(404).json({ msg: "user not found" })
        }

        res.status(200).json({ msg: "user deleted successfully" })

    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


// EXPORT
module.exports = { signup, signin, deleteuser }