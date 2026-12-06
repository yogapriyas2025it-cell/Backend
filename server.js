require('dotenv').config()

const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const helmet = require('helmet')

const connection = require('./config/db')
const limiter = require('./middleware/ratelimit')
const globalerrors = require('./middleware/globalcatches')

const productroutes = require('./routes/productroutes')
const userroutes = require('./routes/userroutes')

const app = express()
const port = process.env.PORT || 3000

// Middlewares
app.use(express.json())
app.use(morgan('combined'))
app.use(cors())
app.use(helmet())
app.use(limiter)

// Routes
app.use('/', productroutes)
app.use('/api', userroutes)

app.get('/health', (req, res) => {
    res.json({ msg: 'server is active' })
})

// Error handler (always last)
app.use(globalerrors)

app.listen(port, () => {
    console.log(`server is running on ${port}`)
    connection()
})