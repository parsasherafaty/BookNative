import express from "express"
import cloudinary from "../lib/cloudinary.js";
import BookModel from "../models/BookModel.js";
import protectRoute from "../middleware/auth.middleware.js";

const bookRouter = express.Router()

bookRouter.post("/" , protectRoute , async(req,res)=>{
    try {
        const {title,caption,rating,image} = req.body;
        let uploadedFile;
        let uploadedImageUrl;

        if(image === "data:image/jpeg;base64,null"){
            const newBook = new BookModel({
                title,
                caption,
                rating,
                image :  "",
                user : req.user._id
            })
    
            await newBook.save();
    
            res.status(201).json(newBook);
        }else{
            uploadedFile = await cloudinary.uploader.upload(image);
            uploadedImageUrl = uploadedFile.secure_url;

            const newBook = new BookModel({
                title,
                caption,
                rating,
                image : uploadedImageUrl,
                user : req.user._id
            })
    
            await newBook.save();
    
            res.status(201).json(newBook);
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})

bookRouter.get("/" , protectRoute , async(req,res)=>{
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;
        const skip = (page - 1) * limit;
        const books = await BookModel.find({}).sort({createdAt : -1}).skip(skip).limit(limit).populate("user" , "username profileImage");
        // what populate method do is gets username and profileImage from the ref model which is user model
        const count = await BookModel.countDocuments();
        res.send({books , currentPage : page , totalBooks : count , totalPages : Math.ceil(count / limit)});
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})

bookRouter.get("/user" , protectRoute , async(req,res)=>{
    try {
        const page = req.query.page || 1;
        const limit = req.query.limit || 5;
        const skip = (page - 1) * limit;
        const books = await BookModel.find({}).sort({createdAt : -1}).skip(skip).limit(limit).populate("user" , "username profileImage");
        // what populate method do is gets username and profileImage from the ref model which is user model
        const count = await BookModel.countDocuments();
        res.send({books , currentPage : page , totalBooks : count , totalPages : Math.ceil(totalBooks / limit)});
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message})
    }
})

bookRouter.delete("/:id" , protectRoute , async(req , res)=>{
    try {
        const book = await BookModel.findById(req.params.id);
        if(!book) return res.status(400).json({message : "Book not found"});

        if(book.user.toString() !== req.user._id.toString()){
            return res.status(401).json({message : "Not authorized"});
        }else{
            await BookModel.findByIdAndDelete(req.params.id);
            if(book.image && book.image.includes("cloudinary")){
                try {
                    const publicId = book.image.split("/").pop().split(".")[0];
                    await cloudinary.uploader.destroy(publicId);
                } catch (error) {
                    console.log(error)
                }
            }
            return res.json({message : "Book deleted successfully"});
        }
    } catch (error) {
        console.log(error);
    }
})

export default bookRouter