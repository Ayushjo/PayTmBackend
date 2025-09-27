"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const accountController_1 = require("../controllers/accountController");
const authChecker_1 = require("../middlewares/authChecker");
const router = (0, express_1.default)();
router.route("/balance").get(authChecker_1.verifyUser, accountController_1.getBalance);
router.route("/send").post(authChecker_1.verifyUser, accountController_1.sendMoney);
exports.default = router;
