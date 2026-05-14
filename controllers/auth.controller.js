const User = require("../models/user.model");

exports.registeruser=async(req,res)=>{
    try{
    const {email} = req.body;
    if(!email){
        return res.status(400).json({message:"invalid email"})
    }
    const user = await User.create(email);
    return res.status(201).json({message:"registered successfully"})
}catch(error){
    return error
}
}

exports.loginuser=async(req,res)=>{
    try{
        const {email}= req.body
        const existinguser= await User.findOne({email})
        if(!existinguser){
            return res.status(400).json({message:"invalid"})
        }
        return res.status(200).json({message:"logined successful"})
    }catch(error){
        return error
    }
}