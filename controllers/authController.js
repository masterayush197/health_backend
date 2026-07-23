const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt =require("jsonwebtoken")

//for avoid duplicating JWT generation code
const generateToken = (user) => 
    {
        return jwt.sign({id: user._id,email: user.email,},process.env.SECRET_KEY,{expiresIn: "1d",});
    };
const register = async (req,res)=>{
    try {
        const {name,email,password} = req.body;
        const oldUser = await User.findOne({email})
        if(oldUser){
            return res.json({
                success:false,
                msg:"user email already Exits"
            })
        }
        const hashPassword = await bcrypt.hash(password,10);
        const user = await User.create({name,email,password:hashPassword})

        const token = generateToken(user);
        
        const userData = user.toObject();
        delete userData.password;
        res.status(201).json({
            success:true,
            msg:"User Registered successfully",
            token,
            user:userData,
        })
    }
    catch(err){
        return res.status(403).json({
            success:false,
            msg:"unable to register",
            error:err.message
        })
    }

}

const login = async (req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                success:false,
                msg:"Invalid Email"
            })
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.status(400).json({
                success:false,
                msg:"invalid password"
            })
        }
        const token = generateToken(user);
        res.json({
            success:true,
            msg:"Login success",
            token,
            data:user
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            msg:"unable to login"
        })
    }
}

const profile = (req,res)=>{
    res.json({
        success:true,
        msg:"Profile fetched",
        user:req.user
    })
}

const logout = (req,res)=>{
    res.json({
        success:true,
        msg:"Logout Successfully "
    })
}

module.exports={register,login,logout,profile}