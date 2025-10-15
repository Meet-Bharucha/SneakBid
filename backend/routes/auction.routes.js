import { Router } from "express"
import { protect, requireRole } from "../middleware/auth.js"
import { createAuction, getAuction, listAuctions, registerForAuction,approveAuction,getPendingAuctions,verifySecretCode } from "../controllers/auction.controller.js"
const router = Router()

router.get("/", listAuctions)
router.get("/:id", getAuction)
router.post("/", protect, requireRole("seller", "admin"), createAuction)
router.get("/pending", protect, requireRole("admin"), getPendingAuctions)
router.put("/:id/approve", protect, requireRole("admin"), approveAuction)
router.post("/:id/register", protect, registerForAuction)
router.post("/:id/verify-code", protect, verifySecretCode)
export default router
