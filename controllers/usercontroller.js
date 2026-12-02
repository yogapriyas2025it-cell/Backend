let Users = require('../models/usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail = require('../utils/gmail')

let signup = async (req,res)=>{

    console.log("Received Body:", req.body);

    const{username,password,email,role}=req.body

    console.log(username);
    console.log(password);
    console.log(email);
    console.log(role);
    //cl-verify whether the user is providing all the details or not?
    if(!username || !password || !email || !role){
        return res.json({msg:"missing fields"})
    }

    //c2-check whether the user already exist or not 
    let userfound = await Users.findOne({username})
    if (userfound){
        return res.json({msg:"user already exist"})
    }

    //T-hash the passwords before storing them in db
    let hashedpassword=await bcrypt.hash(password,10)

await Users.create({username,password:hashedpassword,email,role})
res.json({msg:"Registration successfull"})
await sendemail(email,username);

}

 let signin = async(req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({msg:"Missing fields"});
    }

    // Check email
    let userfound = await Users.findOne({email});

    if(!userfound){
        return res.status(404).json({msg:"User not found"});
    }

    // Check password
    let ispassword = await bcrypt.compare(password,userfound.password);

    if(!ispassword){
        return res.status(401).json({msg:"Password is wrong"});
    }

    // Generate JWT token
    let token = jwt.sign(
        {useremail:email,aud:'secebackend',role:userfound.role},
        process.env.JWTSECRET,
        {expiresIn:'10d'}
    );

    return res.json({
        msg:"Login successfully",
        token,
        userid: userfound._id
    });
}

let deleteuser = async (req,res) => {
    try {
        let userid = req.params.id;

        let deleteduser = await Users.findByIdAndDelete(userid);

        if (!deleteduser) {
            return res.status(404).json({
                msg: "User not found"
            });
        }

        res.json({
            msg: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
}
module.exports = {signup,signin,deleteuser}