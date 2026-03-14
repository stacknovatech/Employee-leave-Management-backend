const leaveService = require("../services/leave.service");
const { sendSuccess, sendError } = require("../utils/responseHandler");

const createLeaveRequest = async (req, res, next) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return sendError(res, 400, "All fields are required (leaveType, startDate, endDate, reason).");
    }

    const leaveRequest = await leaveService.createLeaveRequest(req.user._id, {
      leaveType,
      startDate,
      endDate,
      reason,
    });

    return sendSuccess(res, 201, "Leave request submitted successfully.", { leaveRequest });
  } catch (error) {
    next(error);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const requests = await leaveService.getMyRequests(req.user._id);
    return sendSuccess(res, 200, "Leave requests fetched.", { requests });
  } catch (error) {
    next(error);
  }
};

const getLeaveBalance = async (req, res, next) => {
  try {
    const balance = await leaveService.getLeaveBalance(req.user._id);
    return sendSuccess(res, 200, "Leave balance fetched.", { balance });
  } catch (error) {
    next(error);
  }
};

const getCalendarData = async (req, res, next) => {
  try {
    const calendar = await leaveService.getCalendarData(req.user._id);
    return sendSuccess(res, 200, "Calendar data fetched.", { calendar });
  } catch (error) {
    next(error);
  }
};

module.exports = { createLeaveRequest, getMyRequests, getLeaveBalance, getCalendarData };
