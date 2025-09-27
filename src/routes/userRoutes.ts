import { Router } from "express";
import { createUser, loginUser, searchUser, updateDetails } from "../controllers/userController";
import { verifyUser } from "../middlewares/authChecker";

const router = Router();

router.route("/signup").post(createUser)
router.route("/login").post(loginUser)
router.route("/update").post(verifyUser,updateDetails)
router.route("/search").get(searchUser)
export default router