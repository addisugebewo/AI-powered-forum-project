import { safeExecute } from "../../db/config.js";
import { NotFoundError } from "../utils/errors/index.js";

export const requireAdmin = async (req, res, next) => {
  try {
    const rows = await safeExecute(
      "SELECT role FROM users WHERE user_id = ?",
      [req.user.id],
    );
    if (!rows.length || rows[0].role !== "admin") {
      throw new NotFoundError("Resource not found");
    }
    next();
  } catch (error) {
    next(error);
  }
};
