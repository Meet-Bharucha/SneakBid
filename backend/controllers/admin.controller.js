import User from "../models/User.js"
import Sneaker from "../models/Sneaker.js"

export const listUsers = async (req, res) => {
  const users = await User.find({}).populate("role")
  res.json(users)
}

export const setUserStatus = async (req, res) => {
  const { id } = req.params
  const { status } = req.body
  const user = await User.findByIdAndUpdate(id, { status }, { new: true }).populate("role")
  res.json(user)
}

export const pendingListings = async (req, res) => {
  const items = await Sneaker.find({ status: "Pending" }).populate("seller category")
  res.json(items)
}
