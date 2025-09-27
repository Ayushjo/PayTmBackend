"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMoney = exports.getBalance = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const bankModel_1 = require("../models/bankModel");
const getBalance = async (req, res) => {
    try {
        const userId = req.userId;
        const existingAccount = await bankModel_1.Bank.findOne({ userId });
        if (!existingAccount) {
            return res.status(404).json({ message: "Account not found" });
        }
        const balance = existingAccount.balance;
        res.status(200).json({ balance });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.getBalance = getBalance;
const sendMoney = async (req, res) => {
    try {
        const session = await mongoose_1.default.startSession();
        session.startTransaction();
        const { amount, receiverId } = req.body;
        const senderId = req.userId;
        const sendAccount = await bankModel_1.Bank.findOne({ userId: senderId }).session(session);
        const receiverAccount = await bankModel_1.Bank.findOne({ userId: receiverId }).session(session);
        if (!sendAccount || !receiverAccount) {
            return res.status(404).json({ message: "Account not found" });
        }
        if (sendAccount.balance < amount) {
            return res.status(400).json({ message: "Insufficient balance" });
        }
        sendAccount.balance -= parseInt(amount);
        receiverAccount.balance += parseInt(amount);
        await sendAccount.save();
        await receiverAccount.save();
        await session.commitTransaction();
        session.endSession();
        res.status(200).json({ message: "Money sent successfully" });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.sendMoney = sendMoney;
