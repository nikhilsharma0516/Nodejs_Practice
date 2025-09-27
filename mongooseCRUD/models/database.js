let mongoose=require("mongoose");

let userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:Number,
        required:true,
        unique:true
    }

});

let userModel=mongoose.model("users",userSchema);

module.exports=userModel;