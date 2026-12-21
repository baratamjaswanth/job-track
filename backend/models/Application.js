const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot be more than 100 characters"],
    },
    jobRole: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot be more than 100 characters"],
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    applicationDate: {
      type: Date,
      required: [true, "Application date is required"],
    },
    jobType: {
      type: String,
      required: [true, "Job type is required"],
      enum: {
        values: ["Internship", "Full-time"],
        message: "Job type must be Internship or Full-time",
      },
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: ["Applied", "Assessment", "Interview", "Selected", "Rejected"],
        message: "Status must be Applied, Assessment, Interview, Selected or Rejected",
      },
      default: "Applied",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot be more than 1000 characters"],
      default: "",
    },
    companyWebsite: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: function (value) {
          if (!value) return true;
          return /^https?:\/\/[^\s$.?#].[^\s]*$/i.test(value);
        },
        message: "Company website must start with http:// or https://",
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
