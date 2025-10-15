import dotenv from "dotenv"
import { connectDB } from "./db.js"
import Role from "../models/Role.js"
import User from "../models/User.js"
import bcrypt from "bcryptjs"

dotenv.config()

const seed = async () => {
  await connectDB()
  const existing = await Role.find({})
  if (existing.length === 0) {
    await Role.insertMany([
      { name: "admin", description: "Platform administrator" },
      { name: "seller", description: "Sneaker seller" },
      { name: "buyer", description: "Sneaker buyer/bidder" },
    ])
    console.log("Roles seeded")
  }

  const adminExists = await User.findOne({ username: "admin" })
  if (!adminExists) {
    const adminRole = await Role.findOne({ name: "admin" })
    const hash = await bcrypt.hash("Admin@123", 10)
    await User.create({
      username: "admin",
      email: "admin@example.com",
      password: hash,
      firstName: "Super",
      lastName: "Admin",
      role: adminRole._id,
      status: "Active",
      isVerified: true,
    })
    console.log("Admin user created: admin / Admin@123")
  }
  process.exit(0)
}

seed().catch((e) => {
  console.error(e)
  process.exit(1)
})
