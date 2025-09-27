import { User } from "../models/userModel";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { isAwaitKeyword } from "typescript";
import { Bank } from "../models/bankModel";

dotenv.config();
export const createUser = async (req: any, res: any) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const user = await User.create({ firstName, lastName, email, password });
    const random = 1+ Math.floor(Math.random() * 1000);
    const userAccount = await Bank.create({ userId: user._id,balance:random });
    res.status(201).json(user);
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req: any, res: any) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const isPasswordCorrect = await existingUser.isPasswordCorrect(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
    if (!ACCESS_TOKEN_SECRET) {
      return res.status(500).json({ message: "Access token secret not found" });
    }
    const token = jwt.sign(
      { email: existingUser.email, id: existingUser._id },
      ACCESS_TOKEN_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({ token, message: "Login successful" });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const updateDetails = async (req: any, res: any) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    existingUser.firstName = firstName;
    existingUser.lastName = lastName;
    existingUser.email = email;
    existingUser.password = password;
    const updatedUser = await existingUser.save();
    res
      .status(200)
      .json({ updatedUser, message: "User details updated successfully" });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

export const searchUser = async (req: any, res: any) => {
  try {
    const filter = req.query.filter;
    const users = await User.find({
      $or: [
        { firstName: { $regex: `${filter}`, $options: "i" } },
        { lastName: { $regex: `${filter}`, $options: "i" } },
        
      ],
    });
    if(users.length === 0){
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(
      users.map((user: any) => ({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        id: user._id,
      }))
    );
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
