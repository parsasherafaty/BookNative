import express from "express"
import UserModel from "../models/UserModel.js";
import jwt from "jsonwebtoken"

const authRouter = express.Router();

const generateToken = (userId)=>{
    return jwt.sign({userId} , process.env.JWT_SECRET , {expiresIn : "28d"});
}


authRouter.post("/register" , async (req,res)=>{
    try {
        const {username,email,password} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({message : "All fields are required"});
        }
        if(password.length < 6){
            return res.status(400).json({message : "password must be at least 6 characters"});
        }
        if(username === Number){
            return res.status(400).json({message : "username is not valid"});
        }
        const existingUser = await UserModel.findOne({$or : [{email : email} , {username : username}]});
        if(existingUser) return res.status(400).json({message : "user is already exists"});

        const profileImage = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}`

        const newUser = {
            username,
            email,
            password,
            profileImage
        }

        // await UserModel.create(newUser);

        const user = new UserModel({
            username,
            email,
            password,
            profileImage
        })
        await user.save();

        const token = generateToken(user._id);

        res.status(201).json({token , user : {
            id : user._id,
            username : user.username,
            email : user.email,
            profileImage : user.profileImage,
        }});

    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})

authRouter.post("/login" , async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(400).json({message : "user doesn't exist"})
        }
        const isCorrectPassword = await user.comparePassword(password);
        if(!isCorrectPassword){
            return res.status(400).json({message : "password is not valid"});
        }
        const token = generateToken(user._id);
        res.status(201).json({token , user : {
            id : user._id,
            username : user.username,
            email : user.email,
            profileImage : user.profileImage
        }});
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})


export default authRouter