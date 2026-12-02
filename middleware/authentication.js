const jwt = require('jsonwebtoken')
//client will send the token verify the token
let auth =async (req,res,next)=>{
let token = req.headers.authorization.split(' ')[1]
try{
   if(!token) return res.status(401).json({msg:"Token is required"})
   req.user =  await jwt.verify(token,process.env.JWTSECRET)
next();
}catch(error) {
   res.status(401).json({
      msg:"Authentication failed"
   })
}

}
module.exports = auth


















