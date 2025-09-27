import mongoose from "mongoose";
import { Bank } from "../models/bankModel";


export const getBalance = async(req:any, res:any) =>{
    try {
        const userId =req.userId ;
        const existingAccount = await Bank.findOne({userId});
        if (!existingAccount) {
            return res.status(404).json({ message: "Account not found" });
        }
        const balance = existingAccount.balance;
        res.status(200).json({ balance });

    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error.message });
        
    }
}

export const sendMoney = async(req:any, res:any) =>{
    try {
        const session = await mongoose.startSession();

        session.startTransaction();
        const {amount, receiverId} = req.body;
        const senderId = req.userId;
        const sendAccount = await Bank.findOne({userId:senderId}).session(session);
        const receiverAccount = await Bank.findOne({userId:receiverId}).session(session);
        if(!sendAccount || !receiverAccount){
            return res.status(404).json({ message: "Account not found" });
        }
        if(sendAccount.balance < amount){
            return res.status(400).json({ message: "Insufficient balance" });
        }
        sendAccount.balance -= parseInt(amount);
        receiverAccount.balance += parseInt(amount);
        await sendAccount.save();
        await receiverAccount.save();
        await session.commitTransaction();
        session.endSession();
        res.status(200).json({ message: "Money sent successfully" });
        
    } catch (error:any) {
        console.log(error);
        res.status(500).json({ message: error.message });
        
    }
}