const express = require("express");
const router = express.Router();
const userController = require("../controller/user.controller");
const authenticate = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const ROLES = require("../constants/roles");

router.use(authenticate);

router.get("/profile", userController.getProfile);
router.put("/profile", userController.updateProfile);
router.get("/team", authorize(ROLES.MANAGER), userController.getTeamMembers);

module.exports = router;
