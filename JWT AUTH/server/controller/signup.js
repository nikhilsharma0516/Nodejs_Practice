const user=require('../model/userModel');
const bcrypt=require('bcrypt');
async function createUser(req,res){
    // console.log(req)
    const {name,email,password}=req
    // console.log(name,email,password)
    const hashedpassword=await bcrypt.hash(password,10);
    const createdUser= new user({name,email,password: hashedpassword,role:"customer"});
    const result=await createdUser.save();
    return result;
}
module.exports=createUser;