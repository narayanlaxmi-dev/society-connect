"use client"

import { useState, useEffect } from "react"
import { flatsAPI } from "../services/api"
import { Building, Plus, Edit, Trash2, Search } from "lucide-react"
import toast from "react-hot-toast"

export default function Flats() {
  const [flats, setFlats] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingFlat, setEditingFlat] = useState(null)
  const [formData, setFormData] = useState({
    flat_no: "",
    block: "",
    floor: "",
    size_sqft: "",
    is_active: true,
  })

  useEffect(() => {
    fetchFlats()
  }, [])

  const fetchFlats = async () => {
    try {
      const response = await flatsAPI.getAll()
      setFlats(response || []) // Add fallback to empty array
    } catch (error) {
      console.error("Failed to fetch flats:", error)
      toast.error("Failed to fetch flats")
      setFlats([]) // Set empty array on error
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingFlat) {
        await flatsAPI.update(editingFlat.flat_no, formData)
        toast.success("Flat updated successfully")
      } else {
        await flatsAPI.create(formData)
        toast.success("Flat created successfully")
      }
      fetchFlats()
      resetForm()
    } catch (error) {
      console.error("Operation failed:", error)
      toast.error("Operation failed")
    }
  }

  const handleEdit = (flat) => {
    setEditingFlat(flat)
    setFormData({
      flat_no: flat.flat_no,
      block: flat.block,
      floor: flat.floor,
      size_sqft: flat.size_sqft,
      is_active: flat.is_active,
    })
    setShowModal(true)
  }

  const handleDelete = async (flatNo) => {
    if (window.confirm("Are you sure you want to delete this flat?")) {
      try {
        await flatsAPI.delete(flatNo)
        toast.success("Flat deleted successfully")
        fetchFlats()
      } catch (error) {
        console.error("Failed to delete flat:", error)
        toast.error("Failed to delete flat")
      }
    }
  }

  const resetForm = () => {
    setFormData({
      flat_no: "",
      block: "",
      floor: "",
      size_sqft: "",
      is_active: true,
    })
    setEditingFlat(null)
    setShowModal(false)
  }

  // Add safety check for flats array
  const filteredFlats = (flats || []).filter(
    (flat) =>
      flat.flat_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flat.block?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
          <h1 className="text-2xl font-bold text-gray-900">Flats Management</h1>
          <p className="text-gray-600">Manage society flats and their details</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-primary inline-flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Add Flat</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search flats..."
          className="input-field pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Flats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFlats.map((flat) => (
          <div key={flat.flat_no} className="card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Building className="h-5 w-5 text-primary-600" />
                <h3 className="text-lg font-medium text-gray-900">{flat.flat_no}</h3>
              </div>
              <div className="flex items-center space-x-2">
                <button onClick={() => handleEdit(flat)} className="p-1 text-gray-400 hover:text-primary-600">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => handleDelete(flat.flat_no)} className="p-1 text-gray-400 hover:text-red-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Block:</span>
                <span className="text-sm font-medium">{flat.block}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Floor:</span>
                <span className="text-sm font-medium">{flat.floor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Size:</span>
                <span className="text-sm font-medium">{flat.size_sqft} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Status:</span>
                <span className={`text-sm font-medium ${flat.is_active ? "text-green-600" : "text-red-600"}`}>
                  {flat.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredFlats.length === 0 && !loading && (
        <div className="text-center py-12">
          <Building className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No flats found</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding a new flat.</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">{editingFlat ? "Edit Flat" : "Add New Flat"}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Flat Number</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={formData.flat_no}
                  onChange={(e) => setFormData({ ...formData, flat_no: e.target.value })}
                  disabled={editingFlat}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Block</label>
                <input
                  type="text"
                  required
                  className="input-field mt-1"
                  value={formData.block}
                  onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Floor</label>
                <input
                  type="number"
                  required
                  className="input-field mt-1"
                  value={formData.floor}
                  onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Size (sq ft)</label>
                <input
                  type="number"
                  required
                  className="input-field mt-1"
                  value={formData.size_sqft}
                  onChange={(e) => setFormData({ ...formData, size_sqft: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                  />
                  <span className="ml-2 text-sm text-gray-700">Active</span>
                </label>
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
                  {editingFlat ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
