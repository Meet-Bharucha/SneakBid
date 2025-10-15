import dotenv from "dotenv"
import { connectDB } from "./db.js"
import Category from "../models/Category.js"

dotenv.config()

const seedCategories = async () => {
  await connectDB()

  const existing = await Category.find({})
  if (existing.length === 0) {
    await Category.insertMany([
      { name: "Running", description: "Running sneakers" },
      { name: "Basketball", description: "Basketball sneakers" },
      { name: "Lifestyle", description: "Casual sneakers" },
    ])
    console.log("Categories seeded")
  } else {
    console.log("Categories already exist")
  }

  process.exit(0)
}

seedCategories().catch((err) => {
  console.error(err)
  process.exit(1)
})
