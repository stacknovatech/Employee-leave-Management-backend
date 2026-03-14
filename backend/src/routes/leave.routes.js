const express = require("express");
const router = express.Router();
const leaveController = require("../controller/leave.controller");
const authenticate = require("../middlewares/auth.middleware");
const authorize = require("../middlewares/role.middleware");
const ROLES = require("../constants/roles");

router.use(authenticate);

router.post("/request", authorize(ROLES.EMPLOYEE), leaveController.createLeaveRequest);
router.get("/my-requests", authorize(ROLES.EMPLOYEE), leaveController.getMyRequests);
router.get("/balance", authorize(ROLES.EMPLOYEE), leaveController.getLeaveBalance);
router.get("/calendar", leaveController.getCalendarData);

module.exports = router;
