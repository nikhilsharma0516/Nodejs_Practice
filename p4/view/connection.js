const mongoose=require("mongoose")

async function connectDb(url) {
    return await mongoose.connect(url).then(()=>console.log("database connected")).catch((err)=>console.log(err))

}
module.exports={connectDb}