const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Portfolio = require("../models/Portfolio");
const multer = require("multer");
const path = require("path");

/* ================= MULTER CONFIG ================= */

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

/* ================= CREATE PORTFOLIO ================= */

router.post(
  "/create",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const {
        education,
        skills,
        achievements,
        certifications,
        about,
        github,       // ✅ included
        linkedin,     // ✅ included
      } = req.body;

      let parsedProjects = [];

      if (req.body.projects) {
        parsedProjects = JSON.parse(req.body.projects);
      }

      const portfolio = await Portfolio.create({
        userId: req.user,
        education,
        skills,
        achievements,
        certifications,
        about,
        github,        // ✅ SAVED NOW
        linkedin,      // ✅ SAVED NOW
        projects: parsedProjects,
        profileImage: req.file ? req.file.filename : null,
      });

      res.status(201).json({
        message: "Portfolio created successfully",
        portfolio,
      });

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* ================= GET MY PORTFOLIO ================= */

router.get("/my", authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user });

    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    res.status(200).json(portfolio);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= UPDATE PORTFOLIO ================= */

router.put(
  "/update",
  authMiddleware,
  upload.single("profileImage"),
  async (req, res) => {
    try {
      const updateData = {
        ...req.body,
      };

      // Parse projects JSON if present
      if (req.body.projects) {
        updateData.projects = JSON.parse(req.body.projects);
      }

      // Update image if new file uploaded
      if (req.file) {
        updateData.profileImage = req.file.filename;
      }

      const updatedPortfolio = await Portfolio.findOneAndUpdate(
        { userId: req.user },
        updateData,
        { new: true }
      );

      if (!updatedPortfolio) {
        return res.status(404).json({ message: "Portfolio not found" });
      }

      res.json({
        message: "Portfolio updated successfully",
        updatedPortfolio,
      });

    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

/* ================= DELETE PORTFOLIO ================= */

router.delete("/delete", authMiddleware, async (req, res) => {
  try {
    await Portfolio.findOneAndDelete({ userId: req.user });

    res.json({ message: "Portfolio deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= PUBLIC VIEW ================= */

router.get("/:userId", async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      userId: req.params.userId,
    }).populate("userId", "name");

    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    res.json(portfolio);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;