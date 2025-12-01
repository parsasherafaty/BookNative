import mongoose from "mongoose";
import * as bcrypt from 'bcrypt';

const Schema = new mongoose.Schema({
    username : {type : String , required : true},
    email : {type : String , required : true , unique :true},
    password : {type : String , required : true , minlength : 6},
    profileImage : {type : String , default : ""}
},{timestamps : true}) // timestamps : true will add createdAt and updatedAt

Schema.pre("save" , async function(next) {
    if(!this.isModified("password")){
        return next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password , salt);
    next();
})

Schema.methods.comparePassword = async function(userPassword) {
    return await bcrypt.compare(userPassword , this.password);
}

const UserModel = mongoose.models.user || mongoose.model("user" , Schema);

export default UserModel;