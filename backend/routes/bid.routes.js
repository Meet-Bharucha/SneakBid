import { Router } from "express"
import { protect } from "../middleware/auth.js"
import { getBids, placeBid } from "../controllers/bid.controller.js"
const router = Router()

router.get("/:auctionId", getBids)
router.post("/", protect, placeBid)

export default router
