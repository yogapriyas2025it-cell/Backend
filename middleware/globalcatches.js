let globalerrors=(err,req,res,next)=>{
    console.error(err.stack)
    res.status(500).send('Somrthing went wrong😒😉❌')
    next();
}

module.exports = globalerrors