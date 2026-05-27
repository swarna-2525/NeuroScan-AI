const mongoose = require("mongoose");

const scanResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    flairPath: {
      type: String,
      required: true,
    },

    t1cePath: {
      type: String,
      required: true,
    },

    t2Path: {
      type: String,
      required: true,
    },

    segmentationPath: {
      type: String,
      required: true,
    },

    tumorType: {
      type: String,
      enum: ["HGG", "LGG"],
      required: true,
    },

    previewPath: {
      type: String,
      required: true,
    },

    // 🔥 NEW FIELDS
    survivalDays: {
      type: Number,
    },

    survivalCategory: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ScanResult", scanResultSchema);