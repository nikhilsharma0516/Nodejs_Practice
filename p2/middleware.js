
let checkToken=(req,res,next)=>{
    let token=req.query.token;
    if(token===process.env.mytoken ){
        console.log("Valid user passed through middleware")
        next()
    }else{
        res.status(401).send({
            message:"Unauthorized user"
        })
    }
}
module.exports={checkToken}