// import { Router } from "express"
// import { protect, requireRole } from "../middleware/auth.js"
// import { createSneaker, listSneakers, approveSneaker } from "../controllers/sneaker.controller.js"
// import { pendingListings } from "../controllers/admin.controller.js"
// const router = Router()

// router.get("/", listSneakers)
// router.post("/", protect, requireRole("seller", "admin"), createSneaker)
// router.get("/pending", protect, requireRole("admin"), pendingListings)
// router.patch("/:id/approve", protect, requireRole("admin"), approveSneaker)

// export default router

import { Router } from "express";
import { protect, requireRole } from "../middleware/auth.js";
import { createSneaker, listSneakers, approveSneaker } from "../controllers/sneaker.controller.js";
import { upload } from "../middleware/upload.js";
import { pendingListings } from "../controllers/admin.controller.js"

const router = Router();

router.get("/", listSneakers);
router.post("/", protect, requireRole("seller"), upload.array("images", 5), createSneaker);
router.get("/pending", protect, requireRole("admin"), pendingListings)
router.patch("/:id/approve", protect, requireRole("admin"), approveSneaker);


export default router;
