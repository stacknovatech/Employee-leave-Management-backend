const mongoose = require("mongoose");

const leaveBalanceSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    vacationDays: {
      type: Number,
      default: 20,
    },
    sickDays: {
      type: Number,
      default: 10,
    },
    casualDays: {
      type: Number,
      default: 5,
    },
  },
  { timestamps: true }
);

const LeaveBalance = mongoose.model("LeaveBalance", leaveBalanceSchema);

module.exports = LeaveBalance;
