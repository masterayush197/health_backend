const mongoose =require("mongoose")
const { trim, isLowercase } = require("validator")

const userSchema = new mongoose.Schema({
    name:{
        required:true,
        type:String,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:8
    }
}
,{timestamps:true})

module.exports = mongoose.model("User",userSchema)