
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const blogSchemaDefinition = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true,
        unique: true
    },
    content:{
        type:String,
        required:true,
        unique:true
    },
     category:{
        type:String,
        required:true,
        unique:true
    },
     likes: {
        type: Number,
        default:0
    },


}, {timestamp:true});


const blogModel = mongoose.model("blog", blogSchemaDefinition);

export default blogModel;
