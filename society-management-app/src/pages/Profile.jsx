"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import { documentsAPI } from "../services/api"
import { User, Phone, Mail, Upload, FileText, CheckCircle, XCircle } from "lucide-react"
import toast from "react-hot-toast"

export default function Profile() {
  const { user } = useAuth()
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(false)
  const [uploadingDoc, setUploadingDoc] = useState(false)

  useEffect(() => {
    if (user) {
      fetchDocuments()
    }
  }, [user])

  const fetchDocuments = async () => {
    try {
      const response = await documentsAPI.getByUser(user.id)
      setDocuments(response)
    } catch (error) {
      console.error("Error fetching documents:", error)
    }
  }

  const handleDocumentUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append("document", file)
    formData.append("doc_type", "Other")
    formData.append("user_id", user.id)

    setUploadingDoc(true)
    try {
      await documentsAPI.upload(formData)
      toast.success("Document uploaded successfully")
      fetchDocuments()
    } catch (error) {
      toast.error("Failed to upload document")
    } finally {
      setUploadingDoc(false)
    }
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Please log in to view your profile</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600">Manage your account information and documents</p>
      </div>

      {/* Profile Information */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center space-x-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Name</p>
              <p className="text-sm text-gray-900">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Email</p>
              <p className="text-sm text-gray-900">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Phone className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-500">Phone</p>
              <p className="text-sm text-gray-900">{user?.phone || "Not provided"}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="h-5 w-5 flex items-center justify-center">
              <span className="text-xs font-medium text-gray-400">ROLE</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Role</p>
              <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-1 text-xs font-medium text-primary-700 capitalize">
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Account Status */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Account Status</h2>
        <div className="flex items-center space-x-3">
          <CheckCircle className="h-5 w-5 text-green-500" />
          <span className="text-sm text-green-700">Account Active</span>
        </div>
      </div>

      {/* Documents Section */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Documents</h2>
          <div className="relative">
            <input
              type="file"
              id="document-upload"
              className="hidden"
              onChange={handleDocumentUpload}
              accept=".pdf,.jpg,.jpeg,.png"
            />
            <label htmlFor="document-upload" className="btn-primary cursor-pointer inline-flex items-center space-x-2">
              <Upload className="h-4 w-4" />
              <span>{uploadingDoc ? "Uploading..." : "Upload Document"}</span>
            </label>
          </div>
        </div>

        {documents.length > 0 ? (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{doc.docType}</p>
                    <p className="text-xs text-gray-500">
                      Uploaded on {new Date(doc.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {doc.verified ? (
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                      Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-700">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No documents</h3>
            <p className="mt-1 text-sm text-gray-500">Upload your documents to get started.</p>
          </div>
        )}
      </div>
    </div>
  )
}
