const mongoose = require("mongoose");

const uploadSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filename: { type: String, required: true },
    size: { type: String, required: true }, // File size or "Generated"
    status: { type: String, default: "Pending" }, // "Pending", "Completed", "Error"
    chartType: { type: String, default: null },
    xaxis: { type: String, default: null },
    yaxes: { type: [String], default: [] },
    stats: {
      mean: { type: String, default: null },
      median: { type: String, default: null },
      min: { type: String, default: null },
      max: { type: String, default: null },
    },
    excelData: { type: Array, default: [] }, // Optional: store Excel data for regenerating charts
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Upload", uploadSchema);
