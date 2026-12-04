const express = require('express');
const morgan = require('morgan')
const connection = require('./config/db')
const cors = require('cors');
//const product = require('./models/productmodel')
const limiter = require('./middleware/ratelimit')
//const bcrypt = require('bcrypt')
//const jwt = require('jsonwebtoken')
require('dotenv').config()
//const Users = require('./models/usermodel')
//const sendemail = require('./utils/gmail')
const helmet = require('helmet')
const app = express();
const port = process.env.PORT || 3000
//routes
let productroutes = require('./routes/productroutes')
let userroutes = require('./routes/userroutes')
let globalerrors = require('./middleware/globalcatches')
//To register a MIDDLEWARE
app.use(express.json())
app.use(morgan('combined'))
app.use(cors())
app.use(limiter);
app.use(helmet())
app.use(globalerrors)
app.use('/',productroutes)
app.use('/api',userroutes)


app.get('/health',(req,res)=>{
    res.json({msg:"server is active "})
})

// app.post('/products',async(req,res)=>{
//     try{
//         await product.create(req.body)
//         res.status(200).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.post('/bulkproducts',async(req,res)=>{
//     try{
//         await product.create(req.body)
//         res.status(201).json({msg:"products saved"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.get('/products',async(req,res)=>{
//     try{
//         let productslimit = req.query.maxlimit
//         let fetchproducts = await product.find().limit(productslimit);
//         res.status(200).json(fetchproducts)
        
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })


// app.get('/product',async(req,res)=>{
//     try{
//        let productid = req.query.pid
//        let productone = await product.findOne()
//        res.status(200).json(productone)
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.delete('/product/:id',async(req,res)=>{
//     try{
//         let proid = req.params.id
//         let productid =await product.findByIdAndDelete(proid)
//         res.json({msg:"Product is deleted"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })

// app.patch('/product/:id',async(req,res)=>{
//     try{
//         let proid = req.params.id
//         await product.findByIdAndUpdate(proid,req.body)
//          res.json({msg:"Product is updated"})
//     } catch(error){
//         res.json({msg:error.message})
//     }
// })



//user routes===========
// app.post('/register',async (req,res)=>{
//     const{username,password,email,role}=req.body
//     //cl-verify whether the user is providing all the details or not?
//     if(!username || !password || !email || !role){
//         return res.json({msg:"missing fields"})
//     }

//     //c2-check whether the user already exist or not 
//     let userfound = await Users.findOne({username})
//     if (userfound){
//         return res.json({msg:"user already exist"})
//     }

//     //T-hash the passwords before storing them in db
//     let hashedpassword=await bcrypt.hash(password,10)

// await Users.create({username,password:hashedpassword,email,role})
// res.json({msg:"Registration successfull"})
// await sendemail(email,username);

// })

// app.post('/login', async(req,res)=>{
//     const {email,password} = req.body;

//     if(!email || !password){
//         return res.status(400).json({msg:"Missing fields"});
//     }

//     // Check email
//     let userfound = await Users.findOne({email});

//     if(!userfound){
//         return res.status(404).json({msg:"User not found"});
//     }

//     // Check password
//     let ispassword = await bcrypt.compare(password,userfound.password);

//     if(!ispassword){
//         return res.status(401).json({msg:"Password is wrong"});
//     }

//     // Generate JWT token
//     let token = jwt.sign(
//         {useremail:email,aud:'secebackend'},
//         process.env.JWTSECRET,
//         {expiresIn:'10d'}
//     );

//     return res.json({
//         msg:"Login successfully",
//         token
//     });
// });



app.listen(port,()=> {
    console.log(`server is running on ${port}`)
connection();
})