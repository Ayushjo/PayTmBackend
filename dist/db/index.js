"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        const connectionInstance = await mongoose_1.default.connect(`${process.env.MONGO_DB_URI}/${process.env.DB_NAME}`);
        console.log(`Successfully hosted at ${connectionInstance.connection.host}`);
    }
    catch (error) {
        console.log("Mongo DB connection error", error);
        process.exit(1);
    }
};
exports.default = connectDB;
