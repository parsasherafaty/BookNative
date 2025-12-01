import jwt from "jsonwebtoken"
import UserModel from "../models/UserModel.js"

const protectRoute = async(req,res,next)=>{
    try {
        const {token} = req.headers;
        console.log(token)
        if(!token) return res.status(401).json({message : "Access denied , no authentication"});
        let decode = jwt.verify(token , process.env.JWT_SECRET);

        const user = await UserModel.findById(decode.userId).select("-password");
        if(!user){
            return res.status(401).json({messsage : "Token is not valid"})
        }
        req.user = user;
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({messsage : "Token is not valid"})
    }
}

export default protectRoute

