"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const router = (0, express_1.Router)();
router.route("/signup").post(userController_1.createUser);
router.route("/login").post(userController_1.loginUser);
router.route("/update").post(userController_1.updateDetails);
exports.default = router;
