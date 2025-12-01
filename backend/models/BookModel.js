import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    title : {type : String , required : true},
    caption : {type : String , required : true},
    image : {type : String , default : ""},
    rating : {type : Number , default : 1 , min : 1 , max : 5},
    user : {type : mongoose.Schema.Types.ObjectId , ref : "user" , required : true},
},{timestamps : true})

const BookModel = mongoose.models.book || mongoose.model("book" , Schema);

export default BookModel;