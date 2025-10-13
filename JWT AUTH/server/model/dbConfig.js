const mongoose=require('mongoose');
const dotenv = require('dotenv');
dotenv.config({path:'../.env'})
const connectDB=async()=>{

await mongoose.connect(process.env.URL).then(()=>{
    console.log("Connected to DB");
}).catch((err)=>{
    console.log(err)
})
}
module.exports=connectDB;