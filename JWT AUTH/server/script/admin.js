const user=require("../model/userModel");
const bcrypt=require("bcrypt")
const createAdmin=async()=>{
    try{
        const admin=await user.findOne({email:"admin@123"})
        if(!admin){
            const create=new user({
                email:"admin@123",
                name:"admin123",
                password:await bcrypt.hash("admin123",10),
                role:"admin"
            })
            await create.save()
            console.log("admin created")
        }
        else{
            console.log("admin exist")
        }
    }
    catch(err){
        console.log(err)
    }
}
module.exports=createAdmin;