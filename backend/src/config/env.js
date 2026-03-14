require("dotenv").config();

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/leave-management",
  jwtSecret: process.env.JWT_SECRET || "06cef23dbfbd52d2ee1a44021ba47312",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv: process.env.NODE_ENV || "development",
};

module.exports = config;
