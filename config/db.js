const mongoose = require("mongoose")
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("DB connected successfully");
        
    }
    catch(err){
        console.log("unable to connect");
        console.log(err.message);
        
    }
}

module.exports=connectDB;