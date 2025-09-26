import { Router } from "express";
import { createUser, loginUser, updateDetails } from "../controllers/userController";

const router = Router();

router.route("/signup").post(createUser)
router.route("/login").post(loginUser)
router.route("/update").post(updateDetails)
export default router