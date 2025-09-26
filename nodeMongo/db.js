const {MongoClient} = require('mongodb');
const url="mongodb://localhost:27017";

const client=new MongoClient(url);

async function dbConnect(){
    await client.connect();
    console.log("Database connected");
    let result=client.db("school")
    return result;
}
module.exports={dbConnect};