import Router from "express";
import { getBalance, sendMoney } from "../controllers/accountController";
import { verifyUser } from "../middlewares/authChecker";

const router = Router();

router.route("/balance").get(verifyUser,getBalance);
router.route("/send").post(verifyUser,sendMoney)
export default router;
