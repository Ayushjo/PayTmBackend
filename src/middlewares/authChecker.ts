import jwt from "jsonwebtoken";
import { User } from "../models/userModel";

export const verifyUser = async (req: any, res: any, next: any) => {
  try {
    const  token  = req.headers.authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    } else {
      const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
      if (!ACCESS_TOKEN_SECRET) {
        return res
          .status(500)
          .json({ message: "Access token secret not found" });
      }
      const user = jwt.verify(token, ACCESS_TOKEN_SECRET);
      let userId;
      if (typeof user === "object" && user !== null && "id" in user) {
        userId = (user as jwt.JwtPayload).id;
      } else {
        return res.status(401).json({ message: "Invalid token payload" });
      }
      req.userId = userId;
      next();
    }
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};
