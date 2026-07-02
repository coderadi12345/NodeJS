import mongoose from "mongoose";

const userSchema= new mongoose.Schema({

    name:String,
    email: Number,
    place: String,
    payment: Number
})

export const schema = mongoose.model("User",userSchema)
