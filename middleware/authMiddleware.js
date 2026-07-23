const jwt = require("jsonwebtoken")
const User=require("../models/User")
const authMiddleware =async(req,res,next)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({
                msg:"token not found"
            })
        }
        const decoded =jwt.verify(token,process.env.SECRET_KEY)
        const user = await User.findById(decoded.id)
        if(!user){
            return res.status(401).json({
                msg:"User not found"
            })
        }
        req.user=user;
        next();
    } catch (error) {
        return res.status(500).json({
        success:false,
        msg:"Invalid token",
        error:error
        
        })
    }
}

module.exports=authMiddleware;