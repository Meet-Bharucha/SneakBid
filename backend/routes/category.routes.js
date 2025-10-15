import { Router } from "express"
import Category from "../models/Category.js"
import { protect, requireRole } from "../middleware/auth.js"
const router = Router()

router.get("/", async (req, res) => {
  const cats = await Category.find({})
  res.json(cats)
})

router.post("/", protect, requireRole("admin"), async (req, res) => {
  const cat = await Category.create({
    name: req.body.name,
    description: req.body.description,
    parentCategory: req.body.parentCategory || null,
  })
  res.status(201).json(cat)
})

export default router
