"use client"

import { useState, useEffect } from "react"
import { complaintsAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import { MessageSquare, Plus, Calendar, AlertCircle, CheckCircle, Clock } from "lucide-react"
import toast from "react-hot-toast"

export default function Complaints() {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
  })

  useEffect(() => {
    fetchComplaints()
  }, [])

  const fetchComplaints = async () => {
    try {
      let response
      if (user?.role === "admin") {
        response = await complaintsAPI.getAll()
      } else {
        response = await complaintsAPI.getByUser(user?.id || user?.user_id)
      }
      setComplaints(response || []) // Add fallback to empty array
    } catch (error) {
      console.error("Failed to fetch complaints:", error)
      toast.error("Failed to fetch complaints")
      setComplaints([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await complaintsAPI.create({
        ...formData,
        user_id: user?.id || user?.user_id,
      })
      toast.success("Complaint submitted successfully")
      fetchComplaints()
      setShowModal(false)
      setFormData({ subject: "", description: "" })
    } catch (error) {
      console.error("Failed to submit complaint:", error)
      toast.error("Failed to submit complaint")
    }
  }

  const updateStatus = async (complaintId, status) => {
    try {
      await complaintsAPI.updateStatus(complaintId, status)
      toast.success("Status updated successfully")
      fetchComplaints()
    } catch (error) {
      console.error("Failed to update status:", error)
      toast.error("Failed to update status")
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "In Progress":
        return <AlertCircle className="h-4 w-4 text-blue-500" />
      case "Resolved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700"
      case "In Progress":
        return "bg-blue-100 text-blue-700"
      case "Resolved":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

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
          <h1 className="text-2xl font-bold text-gray-900">Complaints</h1>
          <p className="text-gray-600">Manage and track resident complaints</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary inline-flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>New Complaint</span>
        </button>
      </div>

      {/* Complaints List */}
      <div className="space-y-4">
        {(complaints || []).map((complaint) => (
          <div key={complaint.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <MessageSquare className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-medium text-gray-900">{complaint.subject}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(complaint.status)}`}>
                    {complaint.status}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{complaint.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(complaint.created_at).toLocaleDateString()}</span>
                  </div>
                  {complaint.user_name && (
                    <span>By: {complaint.user_name}</span>
                  )}
                </div>
              </div>
              {user?.role === "admin" && (
                <div className="flex items-center space-x-2">
                  <select
                    value={complaint.status}
                    onChange={(e) => updateStatus(complaint.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded px-2 py-1"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {(complaints || []).length === 0 && !loading && (
        <div className="text-center py-12">
          <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No complaints found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a new complaint.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">New Complaint</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  required
                  rows={4}
                  className="input-field mt-1"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
