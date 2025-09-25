const fs =require("fs")
function logUpdate(filename){
    return (req,res,next)=>{
        fs.appendFile(filename,`${Date()}: ${req.ip} ${req.method}`,(err,data)=>{next()})
    }
}

module.exports={logUpdate}