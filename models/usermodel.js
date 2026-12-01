const mongoose = require('mongoose')

let userschema = new mongoose.Schema({
    username:{type:String,require:true,unique:true},
    password:{type:String,require:true,min:8},
    email:{type:String,require:true,unique:true},
    role:{type:String,enum:["seller","buyer","admin"],require:true},
},{timestamps:true})

let Users = mongoose.model('users',userschema)

module.exports = Users