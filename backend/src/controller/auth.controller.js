const authService = require("../services/auth.service");
const { sendSuccess, sendError } = require("../utils/responseHandler");



const register = async (req, res, next) => {
  try {
    const { name, email, password, confirmPassword, role, department, managerId } = req.body;

    if (password !== confirmPassword) {
      return sendError(res, 400, "Passwords do not match.");
    }

    const result = await authService.register({
      name,
      email,
      password,
      role,
      department,
      managerId,
    });

    return sendSuccess(res, 201, "User registered successfully.", {
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    next(error);
  }
};



const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, "Email and password are required.");
    }

    const result = await authService.login({ email, password });

    return sendSuccess(res, 200, "Login successful.", {
      user: result.user,
      token: result.token,
    });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user._id);
    return sendSuccess(res, 200, "Profile fetched successfully.", { user });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe };
