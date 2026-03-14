const mongoose = require("mongoose");
const LEAVE_TYPES = require("../constants/leaveTypes");
const STATUS_TYPES = require("../constants/statusTypes");

const leaveRequestSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    managerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    leaveType: {
      type: String,
      enum: [LEAVE_TYPES.VACATION, LEAVE_TYPES.SICK, LEAVE_TYPES.CASUAL],
      required: [true, "Leave type is required"],
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    reason: {
      type: String,
      required: [true, "Reason is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: [STATUS_TYPES.PENDING, STATUS_TYPES.APPROVED, STATUS_TYPES.REJECTED],
      default: STATUS_TYPES.PENDING,
    },
    managerComment: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

const LeaveRequest = mongoose.model("LeaveRequest", leaveRequestSchema);

module.exports = LeaveRequest;
