import express from "express";
import multer from "multer";
import path from "path";
import Upload from "../models/Upload.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * Multer setup for Excel uploads
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), "uploads")); // safer than __dirname in ESM
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (
    file.mimetype ===
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
    file.mimetype === "application/vnd.ms-excel"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only Excel files are allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

/**
 * Create new upload (file + metadata + chart info)
 */
router.post("/", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    const { chartType, xaxis, yaxes, stats, excelData } = req.body;

    const parsedYaxes = yaxes ? JSON.parse(yaxes) : [];
    const parsedStats = stats ? JSON.parse(stats) : null;
    const parsedExcelData = excelData ? JSON.parse(excelData) : [];

    const uploadDoc = new Upload({
      userId: req.user.id,
      filename: req.file ? req.file.filename : null,
      size: req.file ? req.file.size : "Generated",
      status: req.file ? "uploaded" : "Completed",
      chartType: chartType || null,
      xaxis: xaxis || null,
      yaxes: parsedYaxes,
      stats: parsedStats,
      excelData: parsedExcelData,
    });

    await uploadDoc.save();
    res.json(uploadDoc);
  } catch (err) {
    console.error("Error saving upload:", err);
    res.status(500).json({ error: "Failed to save upload" });
  }
});

/**
 * Update existing upload by _id
 */
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const uploadDoc = await Upload.findById(req.params.id);
    if (!uploadDoc) return res.status(404).json({ error: "Upload not found" });

    if (uploadDoc.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized" });
    }

    const { filename, size, status, chartType, xaxis, yaxes, stats, excelData } =
      req.body;

    uploadDoc.filename = filename || uploadDoc.filename;
    uploadDoc.size = size || uploadDoc.size;
    uploadDoc.status = status || uploadDoc.status;
    uploadDoc.chartType = chartType || uploadDoc.chartType;
    uploadDoc.xaxis = xaxis || uploadDoc.xaxis;
    uploadDoc.yaxes = yaxes ? JSON.parse(yaxes) : uploadDoc.yaxes;
    uploadDoc.stats = stats ? JSON.parse(stats) : uploadDoc.stats;
    uploadDoc.excelData = excelData ? JSON.parse(excelData) : uploadDoc.excelData;

    await uploadDoc.save();
    res.json(uploadDoc);
  } catch (err) {
    console.error("Error updating upload:", err);
    res.status(500).json({ error: "Failed to update upload" });
  }
});

/**
 * Fetch logged-in user's uploads
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const uploads = await Upload.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(uploads);
  } catch (err) {
    console.error("Error fetching uploads:", err);
    res.status(500).json({ error: "Failed to fetch uploads" });
  }
});

export default router;
