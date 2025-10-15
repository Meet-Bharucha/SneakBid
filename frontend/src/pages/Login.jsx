"use client"

import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import React from "react"
import { AuthContext } from "../context/AuthContext"

export default function Login() {
  const { login } = useContext(AuthContext)
  const [emailOrUsername, setEmailOrUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const nav = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError("")
    try {
      await login(emailOrUsername, password)
      nav("/")
    } catch (e) {
      setError(e?.response?.data?.message || "Login failed")
    }
  }

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form className="space-y-3" onSubmit={onSubmit}>
        <input
          className="input w-full"
          placeholder="Email or Username"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
        />
        <input
          className="input w-full"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button className="btn w-full">Sign In</button>
      </form>
    </div>
  )
}
