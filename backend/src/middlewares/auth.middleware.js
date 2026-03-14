const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config/env");
const { sendError } = require("../utils/responseHandler");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return sendError(res, 401, "Access denied. No token provided.");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, config.jwtSecret);

    const user = await User.findById(decoded.id);
    if (!user) {
      return sendError(res, 401, "User not found. Token is invalid.");
    }

    req.user = user;
    next();
  } catch (error) {
    return sendError(res, 401, "Invalid or expired token.");
  }
};

module.exports = authenticate;
