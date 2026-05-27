const express = require("express");
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");
const scanController = require("../controllers/scanController");

const router = express.Router();

/* =========================
   MULTER CONFIG
========================= */

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* =========================
   ROUTES
========================= */

router.post(
  "/upload",
  authMiddleware,
  upload.fields([
    { name: "flair", maxCount: 1 },
    { name: "t1ce", maxCount: 1 },
    { name: "t2", maxCount: 1 },
  ]),
  scanController.uploadScan
);

router.get("/history", authMiddleware, scanController.getHistory);

module.exports = router;