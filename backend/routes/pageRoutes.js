const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createPage,
  getPages,
  getPage,
  getPageBySlug,
  updatePage,
  deletePage,
  getPageStats,
} = require("../controllers/pageController");

// ==========================
// Public Routes
// ==========================

// Get all pages
router.get("/", getPages);
router.get("/stats", getPageStats);

// Get page by slug
// Example:
// GET /api/pages/slug/homepage
router.get("/slug/:slug", getPageBySlug);

// Get single page by MongoDB ID
// Example:
// GET /api/pages/687a1234abcd...
router.get("/:id", getPage);

// ==========================
// Protected Routes
// ==========================

// Create page
router.post("/", authMiddleware, createPage);

// Update page
router.put("/:id", authMiddleware, updatePage);

// Delete page
router.delete("/:id", authMiddleware, deletePage);

module.exports = router;