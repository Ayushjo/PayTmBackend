import { User } from "../models/userModel";
import jwt from "jsonwebtoken"
import dotenv from "dotenv";

dotenv.config();
export const createUser = async (req: any, res: any) => {
  try {
    const {firstName,lastName,email,password} = req.body;
    if(!firstName || !lastName || !email || !password){
        return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.create({firstName,lastName,email,password});
    res.status(201).json(user);
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async(req:any,res:any)=>{
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({ message: "User not found" });
        }
        const isPasswordCorrect = await existingUser.isPasswordCorrect(password);
        if(!isPasswordCorrect){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET
        if(!ACCESS_TOKEN_SECRET){
            return res.status(500).json({message:"Access token secret not found"});
        }
        const token = jwt.sign(
          { email: existingUser.email, id: existingUser._id },
          ACCESS_TOKEN_SECRET,
          { expiresIn: "7d" }
        );

        return res.status(200).json({token,message:"Login successful"});
        
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error.message });
        
    }
}

export const updateDetails = async(req:any,res:any)=>{
    try {
        const {firstName,lastName,email,password} = req.body;
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({ message: "User not found" });
        }
        existingUser.firstName = firstName;
        existingUser.lastName = lastName;
        existingUser.email = email;
        existingUser.password = password;
        const updatedUser = await existingUser.save();
        res.status(200).json({updatedUser,message:"User details updated successfully"});
        
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error.message });
        
    }
}