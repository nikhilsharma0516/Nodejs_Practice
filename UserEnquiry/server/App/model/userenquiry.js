let mongoose=require('mongoose');
let userschema=mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    phone:{type:String, required:true},
    message:{type:String, required:true}
});
let userModel=mongoose.model('userenquiry', userschema);
module.exports=userModel;