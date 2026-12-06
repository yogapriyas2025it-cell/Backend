const mongoose = require('mongoose')
let dns = require('dns')
let connection=async()=>{
    try{
        await mongoose.connect(process.env.MONGODBURL)
        console.log("db is connected")
    }catch (error)
    {
        console.log(error.message)
        process.exit(0) // it gracefully shut-down
    }
}

module.exports = connection