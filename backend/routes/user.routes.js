import { Router } from "express"
import { protect, requireRole } from "../middleware/auth.js"
import { listUsers, setUserStatus } from "../controllers/admin.controller.js"
const router = Router()

router.get("/", protect, requireRole("admin"), listUsers)
router.patch("/:id/status", protect, requireRole("admin"), setUserStatus)

export default router
