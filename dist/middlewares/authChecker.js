"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyUser = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const verifyUser = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        else {
            const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
            if (!ACCESS_TOKEN_SECRET) {
                return res
                    .status(500)
                    .json({ message: "Access token secret not found" });
            }
            const user = jsonwebtoken_1.default.verify(token, ACCESS_TOKEN_SECRET);
            let userId;
            if (typeof user === "object" && user !== null && "id" in user) {
                userId = user.id;
            }
            else {
                return res.status(401).json({ message: "Invalid token payload" });
            }
            req.userId = userId;
            next();
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};
exports.verifyUser = verifyUser;
