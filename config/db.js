const mongoose = require('mongoose')
let connection=async()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/Yogazz')
        console.log("db is connected")
    }catch (error)
    {
        console.log(error.message)
        process.exit(0) // it gracefully shut-down
    }
}

module.exports = connection