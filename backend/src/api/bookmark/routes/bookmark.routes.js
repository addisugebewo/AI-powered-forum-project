import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import {
  toggleBookmarkController,
  getUserBookmarksController,
} from "../controller/bookmark.controller.js";

const router = express.Router();

router.use(authenticateUser);

// POST /api/bookmarks (Toggle add/remove)
router.post("/", toggleBookmarkController);

// GET /api/bookmarks (Get all user bookmarks)
router.get("/", getUserBookmarksController);

export default router;
