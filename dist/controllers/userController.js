"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchUser = exports.updateDetails = exports.loginUser = exports.createUser = void 0;
const userModel_1 = require("../models/userModel");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const bankModel_1 = require("../models/bankModel");
dotenv_1.default.config();
const createUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await userModel_1.User.create({ firstName, lastName, email, password });
        const random = 1 + Math.floor(Math.random() * 1000);
        const userAccount = await bankModel_1.Bank.create({ userId: user._id, balance: random });
        res.status(201).json(user);
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.createUser = createUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const existingUser = await userModel_1.User.findOne({ email });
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
        const token = jsonwebtoken_1.default.sign({ email: existingUser.email, id: existingUser._id }, ACCESS_TOKEN_SECRET, { expiresIn: "7d" });
        return res.status(200).json({ token, message: "Login successful" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.loginUser = loginUser;
const updateDetails = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const existingUser = await userModel_1.User.findOne({ email });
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
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.updateDetails = updateDetails;
const searchUser = async (req, res) => {
    try {
        const filter = req.query.filter;
        const users = await userModel_1.User.find({
            $or: [
                { firstName: { $regex: `${filter}`, $options: "i" } },
                { lastName: { $regex: `${filter}`, $options: "i" } },
            ],
        });
        if (users.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json(users.map((user) => ({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            id: user._id,
        })));
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.searchUser = searchUser;
