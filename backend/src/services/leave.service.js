const LeaveRequest = require("../models/LeaveRequest");
const LeaveBalance = require("../models/LeaveBalance");
const User = require("../models/User");
const calculateLeaveDays = require("../utils/calculateLeaveDays");
const LEAVE_TYPES = require("../constants/leaveTypes");
const STATUS_TYPES = require("../constants/statusTypes");
const ROLES = require("../constants/roles");
const { getIO } = require("../socket");

const LEAVE_TYPE_FIELDS = {
  [LEAVE_TYPES.VACATION]: "vacationDays",
  [LEAVE_TYPES.SICK]: "sickDays",
  [LEAVE_TYPES.CASUAL]: "casualDays",
};

const createLeaveRequest = async (employeeId, data) => {
  const { leaveType, startDate, endDate, reason } = data;
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (start > end) {
    const error = new Error("Start date must be before end date.");
    error.statusCode = 400;
    throw error;
  }

  const employee = await User.findById(employeeId);
  if (!employee || !employee.managerId) {
    const error = new Error("Employee or manager not found.");
    error.statusCode = 400;
    throw error;
  }

  const requestedDays = calculateLeaveDays(startDate, endDate);
  const balance = await LeaveBalance.findOne({ employeeId });
  
  if (!balance) {
    const error = new Error("Leave balance not found.");
    error.statusCode = 404;
    throw error;
  }

  const balanceField = LEAVE_TYPE_FIELDS[leaveType];
  if (!balanceField) {
    const error = new Error("Invalid leave type.");
    error.statusCode = 400;
    throw error;
  }

  if (balance[balanceField] < requestedDays) {
    const error = new Error(
      `Insufficient ${leaveType} leave balance. Available: ${balance[balanceField]}, Requested: ${requestedDays}`
    );
    error.statusCode = 400;
    throw error;
  }

  const leaveRequest = await LeaveRequest.create({
    employeeId,
    managerId: employee.managerId,
    leaveType,
    startDate: start,
    endDate: end,
    reason,
  });

  try {
    const io = getIO();
    if (io && employee.managerId) {
      io.to(`user-${employee.managerId.toString()}`).emit("newLeaveRequest", leaveRequest);
    }
  } catch (err) {
    console.warn("Socket emit failed:", err.message);
  }

  return leaveRequest;
};

const getMyRequests = async (employeeId) => {
  return await LeaveRequest.find({ employeeId })
    .populate("managerId", "name email")
    .sort({ createdAt: -1 });
};

const getLeaveBalance = async (employeeId) => {
  const balance = await LeaveBalance.findOne({ employeeId });
  if (!balance) {
    const error = new Error("Leave balance not found.");
    error.statusCode = 404;
    throw error;
  }
  return balance;
};

const getCalendarData = async (userId) => {
  const user = await User.findById(userId);
  let query;

  if (user.role === ROLES.MANAGER) {
    query = { managerId: userId, status: STATUS_TYPES.APPROVED };
  } else {
    query = user.managerId
      ? { managerId: user.managerId, status: STATUS_TYPES.APPROVED }
      : {};
  }

  return await LeaveRequest.find(query)
    .populate("employeeId", "name department")
    .sort({ startDate: 1 });
};

module.exports = {
  createLeaveRequest,
  getMyRequests,
  getLeaveBalance,
  getCalendarData,
};
