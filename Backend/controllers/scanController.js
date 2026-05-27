const { spawn } = require("child_process");
const path = require("path");
const ScanResult = require("../models/ScanResult");

exports.uploadScan = async (req, res) => {
  try {
    const flairPath = path.resolve(req.files.flair[0].path);
    const t1cePath = path.resolve(req.files.t1ce[0].path);
    const t2Path = path.resolve(req.files.t2[0].path);
    const age = req.body.age || 50;

    const pythonScript = path.resolve("python/inference.py");

    const pythonProcess = spawn("python", [
      pythonScript,
      flairPath,
      t1cePath,
      t2Path,
      age,
    ]);

    let resultData = "";

    pythonProcess.stdout.on("data", (data) => {
      resultData += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      console.error("🔥 PYTHON ERROR:", data.toString());
    });

    pythonProcess.on("close", async (code) => {
      if (code !== 0) {
        return res.status(500).json({
          message: "Python processing failed",
        });
      }

      try {
        const lines = resultData.trim().split("\n");
        const lastLine = lines[lines.length - 1];
        const result = JSON.parse(lastLine);

        const predictionUrl =
          "http://localhost:5000/uploads" +
          result.prediction_preview.split("uploads")[1];

        const overlayUrl =
          "http://localhost:5000/uploads" +
          result.overlay_preview.split("uploads")[1];

        // ✅ Save to DB
        await new ScanResult({
          user: req.user.id,
          flairPath,
          t1cePath,
          t2Path,
          segmentationPath: predictionUrl,
          previewPath: overlayUrl,
          tumorType: result.classification,
          survivalDays: result.survival_days,
          survivalCategory: result.survival_category,
        }).save();

        // ✅ Send FULL response to frontend
        return res.json({
          result: {
            tumorType: result.classification,
            survivalDays: result.survival_days,
            survivalCategory: result.survival_category,
            predictionImage: predictionUrl,
            overlayImage: overlayUrl,
            tumorVolume: result.tumor_volume_cm3,
            coreVolume: result.core_volume_cm3,
            edemaVolume: result.edema_volume_cm3,
            enhanceVolume: result.enhance_volume_cm3,
          },
        });
      } catch (err) {
        console.error("JSON parse error:", err);
        return res.status(500).json({
          message: "Invalid Python response",
        });
      }
    });
  } catch (error) {
    console.error("Server error:", error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const scans = await ScanResult.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json({ scans });
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch scan history",
    });
  }
};