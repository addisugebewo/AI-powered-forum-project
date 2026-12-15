import express from "express";

import {
  getNotificationsController,
  getUnreadCountController,
  markNotificationAsReadController,
  markAllNotificationsAsReadController,
} from "../controller/notification.controller.js";

import { authenticateUser } from "../../../middleware/authentication.js";

const router = express.Router();

router.use(authenticateUser);

// GET /api/notifications
router.get("/", getNotificationsController);

// GET /api/notifications/unread-count
router.get("/unread-count", getUnreadCountController);

// PATCH /api/notifications/read-all
router.patch(
  "/read-all",
  markAllNotificationsAsReadController,
);

// PATCH /api/notifications/:id/read
router.patch("/:id/read", markNotificationAsReadController);

export default router;
