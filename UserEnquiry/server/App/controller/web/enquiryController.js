let express = require('express');
const userModel = require('../../model/userenquiry');
const { stack } = require('../../routes/web/enquiryRoute');

let enquiryInsert = (req, res) => {
   let {name, email, phone, message} = req.body;
   let enquiry = new userModel({
    name: name,
    email: email,
    phone: phone,
    message: message

   })
   enquiry.save().then(()=>{
    res.status(200).json({message: "Enquiry Submitted Successfully"})
   }).catch((err)=>{
    res.status(500).json({message: "Error in Enquiry Submission"})
   })
}

let enquiryList= async (req,res)=>{
    let data= await userModel.find();
    return res.send({status:200,enquiry:data});
}
let enquiryDelete=async(req,res)=>{
    let id=req.params.id;
    let enquiryDel=await userModel.deleteOne({_id:id});
    return res.send({status:200,message:"Enquiry Deleted Successfully"});
}
module.exports = { enquiryInsert,enquiryList,enquiryDelete };