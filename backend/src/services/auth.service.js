const User = require("../models/User");
const LeaveBalance = require("../models/LeaveBalance");
const generateToken = require("../utils/generateToken");
const ROLES = require("../constants/roles");

const register = async ({ name, email, password, role, department, managerId }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const error = new Error("Email is already registered.");
    error.statusCode = 400;
    throw error;
  }

  if (role === ROLES.EMPLOYEE && !managerId) {
    const error = new Error("Manager ID is required for employees.");
    error.statusCode = 400;
    throw error;
  }

  if (managerId) {
    const manager = await User.findById(managerId);
    if (!manager || manager.role !== ROLES.MANAGER) {
      const error = new Error("Invalid manager ID. The specified user is not a manager.");
      error.statusCode = 400;
      throw error;
    }
  }

  const user = await User.create({
    name,
    email,
    password,
    role,
    department,
    managerId: role === ROLES.EMPLOYEE ? managerId : null,
  });

  await LeaveBalance.create({ employeeId: user._id });

  const token = generateToken(user._id);

  return { user, token };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  const token = generateToken(user._id);
  user.password = undefined;

  return { user, token };
};

const getProfile = async (userId) => {
  const user = await User.findById(userId).populate("managerId", "name email");
  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }
  return user;
};

module.exports = { register, login, getProfile };
