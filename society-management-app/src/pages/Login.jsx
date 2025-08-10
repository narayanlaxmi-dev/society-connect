"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { Building } from "lucide-react"
import toast from "react-hot-toast"

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    const result = await login(formData.email, formData.password)

    if (result.success) {
      navigate("/dashboard")
    }

    setLoading(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleDemoLogin = (email, password) => {
    setFormData({ email, password })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-100">
            <Building className="h-8 w-8 text-primary-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Or{" "}
            <Link to="/register" className="font-medium text-primary-600 hover:text-primary-500">
              create a new account
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="input-field mt-1"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="input-field mt-1"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </div>
        </form>

        {/* Demo Credentials Section */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-sm font-medium text-blue-900 mb-3">Demo Credentials</h3>
          <div className="space-y-2">
            <button
              onClick={() => handleDemoLogin("admin@society.com", "admin123")}
              className="w-full text-left p-2 text-sm bg-blue-100 hover:bg-blue-200 rounded border border-blue-300 transition-colors"
            >
              <span className="font-medium text-blue-900">Admin:</span> admin@society.com / admin123
            </button>
            <button
              onClick={() => handleDemoLogin("resident@society.com", "resident123")}
              className="w-full text-left p-2 text-sm bg-green-100 hover:bg-green-200 rounded border border-green-300 transition-colors"
            >
              <span className="font-medium text-green-900">Resident:</span> resident@society.com / resident123
            </button>
            <button
              onClick={() => handleDemoLogin("security@society.com", "security123")}
              className="w-full text-left p-2 text-sm bg-yellow-100 hover:bg-yellow-200 rounded border border-yellow-300 transition-colors"
            >
              <span className="font-medium text-yellow-900">Security:</span> security@society.com / security123
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
