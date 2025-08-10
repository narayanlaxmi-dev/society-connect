"use client"

import { useState, useEffect } from "react"
import { visitorsAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import { UserCheck, Plus, Clock, LogOut, Building } from "lucide-react"
import toast from "react-hot-toast"

export default function Visitors() {
  const { user } = useAuth()
  const [visitors, setVisitors] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    flat_no: "",
  })

  useEffect(() => {
    fetchVisitors()
  }, [])

  const fetchVisitors = async () => {
    try {
      const response = await visitorsAPI.getAll()
      setVisitors(response.data)
    } catch (error) {
      toast.error("Failed to fetch visitors")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await visitorsAPI.create({
        ...formData,
        logged_by: user.user_id,
      })
      toast.success("Visitor logged successfully")
      fetchVisitors()
      setShowModal(false)
      setFormData({ name: "", contact: "", flat_no: "" })
    } catch (error) {
      toast.error("Failed to log visitor")
    }
  }

  const handleCheckOut = async (visitorId) => {
    try {
      await visitorsAPI.checkOut(visitorId)
      toast.success("Visitor checked out successfully")
      fetchVisitors()
    } catch (error) {
      toast.error("Failed to check out visitor")
    }
  }

  const activeVisitors = visitors.filter((visitor) => !visitor.out_time)
  const checkedOutVisitors = visitors.filter((visitor) => visitor.out_time)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Visitor Management</h1>
          <p className="text-gray-600">Log and manage visitor entries</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary inline-flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Log Visitor</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg bg-green-100">
              <UserCheck className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Active Visitors</p>
              <p className="text-2xl font-semibold text-gray-900">{activeVisitors.length}</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg bg-blue-100">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Today's Total</p>
              <p className="text-2xl font-semibold text-gray-900">
                {visitors.filter((v) => new Date(v.in_time).toDateString() === new Date().toDateString()).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Visitors */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Active Visitors</h2>
        {activeVisitors.length > 0 ? (
          <div className="space-y-3">
            {activeVisitors.map((visitor) => (
              <div
                key={visitor.visitor_id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-2 rounded-lg bg-green-100">
                      <UserCheck className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{visitor.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Contact: {visitor.contact}</span>
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4" />
                        <span>Flat: {visitor.flat_no}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>In: {new Date(visitor.in_time).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleCheckOut(visitor.visitor_id)}
                  className="inline-flex items-center space-x-1 text-sm bg-red-100 text-red-700 px-3 py-1 rounded-lg hover:bg-red-200"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Check Out</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <UserCheck className="mx-auto h-8 w-8 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">No active visitors</p>
          </div>
        )}
      </div>

      {/* Recent Check-outs */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Check-outs</h2>
        {checkedOutVisitors.slice(0, 5).length > 0 ? (
          <div className="space-y-3">
            {checkedOutVisitors.slice(0, 5).map((visitor) => (
              <div
                key={visitor.visitor_id}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-2 rounded-lg bg-gray-200">
                      <UserCheck className="h-5 w-5 text-gray-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{visitor.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>Contact: {visitor.contact}</span>
                      <div className="flex items-center space-x-1">
                        <Building className="h-4 w-4" />
                        <span>Flat: {visitor.flat_no}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-gray-500">
                  <div>In: {new Date(visitor.in_time).toLocaleTimeString()}</div>
                  <div>Out: {new Date(visitor.out_time).toLocaleTimeString()}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <Clock className="mx-auto h-8 w-8 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">No recent check-outs</p>
          </div>
        )}
      </div>

      {/* Log Visitor Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Log New Visitor</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Visitor Name</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  placeholder="Enter visitor name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                <input
                  type="tel"
                  required
                  className="input-field mt-1"
                  placeholder="Enter contact number"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Flat Number</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  placeholder="Enter flat number"
                  value={formData.flat_no}
                  onChange={(e) => setFormData({ ...formData, flat_no: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Log Visitor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
