let userModel=require('../../models/database');
let userInsert=(req,res)=>{
    let {sname,semail,sphone}=req.body;
    let user= new userModel({
        name:sname,
        email:semail,
        phone:sphone
    })
    user.save().then(()=>{
        return res.json({status:200,msg:"user created"})
    }).catch((err)=>{
        return res.json({status:400,msg:"user not created",err:err})    
    });
}

let userList=async (req,res)=>{
    let data=await userModel.find();
    return res.status(200).json({status:200,msg:"data found",data:data})
}

let userDelete=async (req,res)=>{
    let uid=req.params.id;
    let del=await userModel.deleteOne({_id:uid});
    return res.status(200).json({
        status:200,msg:"user deleted",
        del:del
    })
}
let userUpdate=async (req,res)=>{
    let id=req.params.id;
    let updateObject={
        name:req.body.sname,
        email:req.body.semail,
        phone:req.body.sphone    
    }
    let updated=await userModel.updateOne({_id:id},updateObject);
    return res.status(200).json({status:200,msg:"user updated",updated:updated})
    return res.status(404).json({status:404,msg:"user not found"});
}
module.exports={userInsert,userList,userDelete,userUpdate};