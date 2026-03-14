const userService = require("../services/user.service");
const { sendSuccess } = require("../utils/responseHandler");

const getProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.user._id);
    return sendSuccess(res, 200, "User profile fetched.", { user });
  } catch (error) {
    next(error);
  }
};

const getTeamMembers = async (req, res, next) => {
  try {
    const members = await userService.getTeamMembers(req.user._id);
    return sendSuccess(res, 200, "Team members fetched.", { members });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await userService.updateProfile(req.user._id, req.body);
    return sendSuccess(res, 200, "Profile updated successfully.", { user });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, getTeamMembers, updateProfile };
