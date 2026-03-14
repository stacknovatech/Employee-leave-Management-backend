const LeaveRequest = require("../models/LeaveRequest");
const LeaveBalance = require("../models/LeaveBalance");
const calculateLeaveDays = require("../utils/calculateLeaveDays");
const STATUS_TYPES = require("../constants/statusTypes");
const LEAVE_TYPES = require("../constants/leaveTypes");
const { getIO } = require("../socket");

const LEAVE_TYPE_FIELDS = {
  [LEAVE_TYPES.VACATION]: "vacationDays",
  [LEAVE_TYPES.SICK]: "sickDays",
  [LEAVE_TYPES.CASUAL]: "casualDays",
};

const getTeamRequests = async (managerId) => {
  return await LeaveRequest.find({ managerId })
    .populate("employeeId", "name email department")
    .sort({ createdAt: -1 });
};

const approveLeave = async (managerId, leaveId, comment) => {
  const leaveRequest = await LeaveRequest.findById(leaveId);

  if (!leaveRequest) {
    const error = new Error("Leave request not found.");
    error.statusCode = 404;
    throw error;
  }

  if (leaveRequest.managerId.toString() !== managerId.toString()) {
    const error = new Error("You are not authorized to approve this request.");
    error.statusCode = 403;
    throw error;
  }

  if (leaveRequest.status !== STATUS_TYPES.PENDING) {
    const error = new Error(`This request has already been ${leaveRequest.status}.`);
    error.statusCode = 400;
    throw error;
  }

  const days = calculateLeaveDays(leaveRequest.startDate, leaveRequest.endDate);
  const balanceField = LEAVE_TYPE_FIELDS[leaveRequest.leaveType];
  const balance = await LeaveBalance.findOne({ employeeId: leaveRequest.employeeId });

  if (!balance || balance[balanceField] < days) {
    const error = new Error("Employee does not have sufficient leave balance.");
    error.statusCode = 400;
    throw error;
  }

  balance[balanceField] -= days;
  await balance.save();

  leaveRequest.status = STATUS_TYPES.APPROVED;
  leaveRequest.managerComment = comment || "";
  await leaveRequest.save();

  try {
    const io = getIO();
    if (io) {
      io.to(`user-${leaveRequest.employeeId.toString()}`).emit("leaveRequestUpdated", leaveRequest);
      io.to(`user-${managerId.toString()}`).emit("leaveRequestUpdated", leaveRequest);
    }
  } catch (err) {
    console.warn("Socket emit failed:", err.message);
  }

  return leaveRequest;
};

const rejectLeave = async (managerId, leaveId, comment) => {
  const leaveRequest = await LeaveRequest.findById(leaveId);

  if (!leaveRequest) {
    const error = new Error("Leave request not found.");
    error.statusCode = 404;
    throw error;
  }

  if (leaveRequest.managerId.toString() !== managerId.toString()) {
    const error = new Error("You are not authorized to reject this request.");
    error.statusCode = 403;
    throw error;
  }

  if (leaveRequest.status !== STATUS_TYPES.PENDING) {
    const error = new Error(`This request has already been ${leaveRequest.status}.`);
    error.statusCode = 400;
    throw error;
  }

  leaveRequest.status = STATUS_TYPES.REJECTED;
  leaveRequest.managerComment = comment || "";
  await leaveRequest.save();

  try {
    const io = getIO();
    if (io) {
      io.to(`user-${leaveRequest.employeeId.toString()}`).emit("leaveRequestUpdated", leaveRequest);
      io.to(`user-${managerId.toString()}`).emit("leaveRequestUpdated", leaveRequest);
    }
  } catch (err) {
    console.warn("Socket emit failed:", err.message);
  }

  return leaveRequest;
};

module.exports = { getTeamRequests, approveLeave, rejectLeave };
