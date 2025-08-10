"use client"

import { useState, useEffect } from "react"
import { noticesAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import { Bell, Plus, Calendar, Edit, Trash2 } from "lucide-react"
import toast from "react-hot-toast"

export default function Notices() {
  const { user } = useAuth()
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingNotice, setEditingNotice] = useState(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  })

  useEffect(() => {
    fetchNotices()
  }, [])

  const fetchNotices = async () => {
    try {
      const response = await noticesAPI.getAll()
      setNotices(response || []) // Add fallback to empty array
    } catch (error) {
      console.error("Failed to fetch notices:", error)
      toast.error("Failed to fetch notices")
      setNotices([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingNotice) {
        await noticesAPI.update(editingNotice.id, formData)
        toast.success("Notice updated successfully")
      } else {
        await noticesAPI.create({
          ...formData,
          created_by: user?.id || user?.user_id,
        })
        toast.success("Notice created successfully")
      }
      fetchNotices()
      resetForm()
    } catch (error) {
      console.error("Operation failed:", error)
      toast.error("Operation failed")
    }
  }

  const handleEdit = (notice) => {
    setEditingNotice(notice)
    setFormData({
      title: notice.title,
      description: notice.description,
    })
    setShowModal(true)
  }

  const handleDelete = async (noticeId) => {
    if (window.confirm("Are you sure you want to delete this notice?")) {
      try {
        await noticesAPI.delete(noticeId)
        toast.success("Notice deleted successfully")
        fetchNotices()
      } catch (error) {
        console.error("Failed to delete notice:", error)
        toast.error("Failed to delete notice")
      }
    }
  }

  const resetForm = () => {
    setFormData({ title: "", description: "" })
    setEditingNotice(null)
    setShowModal(false)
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
          <h1 className="text-2xl font-bold text-gray-900">Notices</h1>
          <p className="text-gray-600">{user?.role === "admin" ? "Manage society notices" : "View important notices"}</p>
        </div>
        {user?.role === "admin" && (
          <button onClick={() => setShowModal(true)} className="btn-primary inline-flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>New Notice</span>
          </button>
        )}
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {(notices || []).map((notice) => (
          <div key={notice.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <Bell className="h-5 w-5 text-primary-600" />
                  <h3 className="text-lg font-medium text-gray-900">{notice.title}</h3>
                </div>
                <p className="text-gray-600 mb-3">{notice.description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(notice.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              {user?.role === "admin" && (
                <div className="flex items-center space-x-2">
                  <button onClick={() => handleEdit(notice)} className="p-1 text-gray-400 hover:text-primary-600">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button onClick={() => handleDelete(notice.id)} className="p-1 text-gray-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {(notices || []).length === 0 && !loading && (
        <div className="text-center py-12">
          <Bell className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No notices found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by creating a new notice.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">{editingNotice ? "Edit Notice" : "New Notice"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingNotice ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
