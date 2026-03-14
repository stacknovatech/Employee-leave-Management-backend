const User = require("../models/User");
const ROLES = require("../constants/roles");

const getUserById = async (userId) => {
  const user = await User.findById(userId).populate("managerId", "name email");
  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

const getTeamMembers = async (managerId) => {
  return await User.find({
    managerId,
    role: ROLES.EMPLOYEE,
  }).select("-password");
};

const updateProfile = async (userId, updates) => {
  const allowedFields = ["name", "department"];
  const filteredUpdates = {};

  for (const key of allowedFields) {
    if (updates[key] !== undefined) {
      filteredUpdates[key] = updates[key];
    }
  }

  const user = await User.findByIdAndUpdate(userId, filteredUpdates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

module.exports = { getUserById, getTeamMembers, updateProfile };
