
const {signup,signin,deleteuser} = require('../controllers/usercontroller')

const express = require('express')
const router = express.Router()

router.post('/register',signup)
router.post('/login',signin)
router.delete('/delete/:id',deleteuser)

module.exports = router
