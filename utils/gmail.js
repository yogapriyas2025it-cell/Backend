const nodemailer = require('nodemailer');
require('dotenv').config()

let sendemail=async (email,username)=>{
    //Create a transporter
let transporter =await nodemailer.createTransport({
    service:'gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
})
//Compose a message
let messageformat = {
    from: process.env.GMAILUSER, // sender address
    to: email, // list of recipients
    subject: "Account creation", // subject line
    text: `HI,${username} your account is created successfully `, // plain text body
    html: `<b> HI,${username} your account is created successfully </b>`, // HTML body
    //  body
}
//send the email
await transporter.sendMail(messageformat)
console.log("Email is forwarded")

}
module.exports = sendemail;


