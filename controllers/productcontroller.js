const product = require('../models/productmodel')

//create operations
let createproduct = async(req,res)=>{
    try{
        await product.create(req.body)
        res.status(200).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
}

let bulkproducts = async(req,res)=>{
    try{
        await product.insertMany(req.body)
        res.status(200).json({msg:"products saved"})
    } catch(error){
        res.json({msg:error.message})
    }
}
//read operations

let fetchallproducts = async(req,res)=>{
    try{
        let productslimit = req.query.maxlimit
        let fetchproducts = await product.find().limit(productslimit);
        res.status(200).json(fetchproducts)
        
    } catch(error){
        res.json({msg:error.message})
    }
}

let fetchproduct = async(req,res)=>{
    try{
       let productid = req.query.pid
       let productone = await product.findOne()
       res.status(200).json(productone)
    } catch(error){
        res.json({msg:error.message})
    }
}

//update
let updateproduct = async(req,res)=>{
    try{
        let proid = req.params.id
        await product.findByIdAndUpdate(proid,req.body)
         res.json({msg:"Product is updated"})
    } catch(error){
        res.json({msg:error.message})
    }
}


//deletee
let deleteproduct = async(req,res)=>{
    try{
        let proid = req.params.id
        let productid =await product.findByIdAndDelete(proid)
        res.json({msg:"Product is deleted"})
    } catch(error){
        res.json({msg:error.message})
    }
}
module.exports = {createproduct,bulkproducts,fetchallproducts,fetchproduct,updateproduct,deleteproduct}