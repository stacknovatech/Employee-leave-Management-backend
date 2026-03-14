const express = require("express");
const router = express.Router();
const managerController = require("../controller/manager.controller");
const authenticate = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const ROLES = require("../constants/roles");

router.use(authenticate);
router.use(authorize(ROLES.MANAGER));

router.get("/team-requests", managerController.getTeamRequests);
router.put("/leave/:id/approve", managerController.approveLeave);
router.put("/leave/:id/reject", managerController.rejectLeave);

module.exports = router;
