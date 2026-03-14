const managerService = require("../services/manager.service");
const { sendSuccess } = require("../utils/responseHandler");

const getTeamRequests = async (req, res, next) => {
  try {
    const requests = await managerService.getTeamRequests(req.user._id);
    return sendSuccess(res, 200, "Team leave requests fetched.", { requests });
  } catch (error) {
    next(error);
  }
};

const approveLeave = async (req, res, next) => {
  try {
    const { comment } = req.body;
    const leaveRequest = await managerService.approveLeave(req.user._id, req.params.id, comment);
    return sendSuccess(res, 200, "Leave request approved.", { leaveRequest });
  } catch (error) {
    next(error);
  }
};

const rejectLeave = async (req, res, next) => {
  try {
    const { comment } = req.body;
    const leaveRequest = await managerService.rejectLeave(req.user._id, req.params.id, comment);
    return sendSuccess(res, 200, "Leave request rejected.", { leaveRequest });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTeamRequests, approveLeave, rejectLeave };
