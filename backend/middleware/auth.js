const jwt = require('jsonwebtoken')

let protectAuth = async(req,res,next)=>{
    try{
     const authHeader = req.headers.authorization;
     if(!authHeader){
        return res.status(401).json({
            message:"NO token, Please login first"
        })
     }
     
     //token
     const token = authHeader.split(" ")[1];
     const decoded = jwt.verify(token,process.env.SECRET_KEY)
     req.user = decoded;
     next();

    }catch(error){
        return res.status(500).json({
            message:"Server error",
            error:error.message
        })
    }
}

module.exports = {protectAuth};   