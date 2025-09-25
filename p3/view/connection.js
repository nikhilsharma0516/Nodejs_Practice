const mongoose=require("mongoose")

async function connect(url) {
    return mongoose.connect(url).then(()=>console.log("database connected")).catch((err)=>console.log(err))

}
module.exports={connect}