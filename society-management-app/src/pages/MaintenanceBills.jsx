"use client"

import { useState, useEffect } from "react"
import { maintenanceAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import { CreditCard, Calendar, CheckCircle, XCircle, AlertCircle, Plus, Filter } from "lucide-react"
import toast from "react-hot-toast"

export default function MaintenanceBills() {
  const { user } = useAuth()
  const [bills, setBills] = useState([])
  const [loading, setLoading] = useState(true)
  const [paymentModal, setPaymentModal] = useState(false)
  const [createModal, setCreateModal] = useState(false)
  const [selectedBill, setSelectedBill] = useState(null)
  const [filterStatus, setFilterStatus] = useState("ALL")
  const [paymentData, setPaymentData] = useState({
    payment_mode: "Online",
    transaction_id: "",
  })
  const [newBill, setNewBill] = useState({
    amount: "",
    dueDate: "",
    month: "",
    description: "",
    flatId: "",
    userId: ""
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    fetchBills()
  }, [])

  const fetchBills = async () => {
    try {
      setLoading(true)
      let response
      if (user.role === "ADMIN") {
        response = await maintenanceAPI.getAll()
      } else {
        response = await maintenanceAPI.getByUser(user.id)
      }
      setBills(response)
    } catch (error) {
      console.error("Error fetching bills:", error)
      toast.error("Failed to fetch bills")
    } finally {
      setLoading(false)
    }
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!paymentData.transaction_id.trim()) {
      setErrors({ transaction_id: "Transaction ID is required" })
      return
    }
    
    try {
      await maintenanceAPI.pay(selectedBill.id, paymentData)
      toast.success("Payment recorded successfully")
      fetchBills()
      setPaymentModal(false)
      setSelectedBill(null)
      setPaymentData({ payment_mode: "Online", transaction_id: "" })
      setErrors({})
    } catch (error) {
      console.error("Payment error:", error)
      toast.error("Payment failed")
    }
  }

  const handleCreateBill = async (e) => {
    e.preventDefault()
    
    // Validation
    const newErrors = {}
    if (!newBill.amount || parseFloat(newBill.amount) <= 0) {
      newErrors.amount = "Valid amount is required"
    }
    if (!newBill.dueDate) {
      newErrors.dueDate = "Due date is required"
    }
    if (!newBill.month) {
      newErrors.month = "Month is required"
    }
    if (!newBill.flatId) {
      newErrors.flatId = "Flat is required"
    }
    if (!newBill.userId) {
      newErrors.userId = "User is required"
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    try {
      const billData = {
        amount: parseFloat(newBill.amount),
        dueDate: new Date(newBill.dueDate).toISOString(),
        month: newBill.month,
        description: newBill.description,
        flat: { id: parseInt(newBill.flatId) },
        user: { id: parseInt(newBill.userId) }
      }
      
      await maintenanceAPI.create(billData)
      toast.success("Bill created successfully")
      fetchBills()
      setCreateModal(false)
      setNewBill({ amount: "", dueDate: "", month: "", description: "", flatId: "", userId: "" })
      setErrors({})
    } catch (error) {
      console.error("Create bill error:", error)
      toast.error("Failed to create bill")
    }
  }

  const openPaymentModal = (bill) => {
    setSelectedBill(bill)
    setPaymentModal(true)
  }

  const getFilteredBills = () => {
    if (filterStatus === "ALL") return bills
    return bills.filter(bill => bill.status === filterStatus)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "PAID": return "bg-green-100 text-green-700"
      case "PENDING": return "bg-yellow-100 text-yellow-700"
      case "OVERDUE": return "bg-red-100 text-red-700"
      default: return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "PAID": return <CheckCircle className="h-3 w-3 mr-1" />
      case "PENDING": return <AlertCircle className="h-3 w-3 mr-1" />
      case "OVERDUE": return <XCircle className="h-3 w-3 mr-1" />
      default: return null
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Maintenance Bills</h1>
          <p className="text-gray-600">
            {user.role === "ADMIN" ? "Manage all maintenance bills" : "View and pay your maintenance bills"}
          </p>
        </div>
        {user.role === "ADMIN" && (
          <button onClick={() => setCreateModal(true)} className="btn-primary flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Bill</span>
          </button>
        )}
      </div>

      {/* Filter */}
      <div className="flex items-center space-x-4">
        <Filter className="h-5 w-5 text-gray-500" />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="ALL">All Bills</option>
          <option value="PENDING">Pending</option>
          <option value="PAID">Paid</option>
          <option value="OVERDUE">Overdue</option>
        </select>
      </div>

      {/* Bills List */}
      <div className="space-y-4">
        {getFilteredBills().map((bill) => (
          <div key={bill.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-lg ${bill.status === "PAID" ? "bg-green-100" : bill.status === "OVERDUE" ? "bg-red-100" : "bg-yellow-100"}`}>
                    <CreditCard
                      className={`h-6 w-6 ${bill.status === "PAID" ? "text-green-600" : bill.status === "OVERDUE" ? "text-red-600" : "text-yellow-600"}`}
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {bill.month} - ${bill.amount}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {new Date(bill.dueDate).toLocaleDateString()}</span>
                    </div>
                    {bill.paidDate && (
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4" />
                        <span>Paid: {new Date(bill.paidDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                  {bill.description && (
                    <p className="text-sm text-gray-600 mt-1">{bill.description}</p>
                  )}
                  {user.role === "ADMIN" && (
                    <div className="text-sm text-gray-500 mt-1">
                      <span>User: {bill.user?.name || 'N/A'}</span>
                      <span className="mx-2">•</span>
                      <span>Flat: {bill.flat?.number || 'N/A'}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${getStatusColor(bill.status)}`}
                >
                  {getStatusIcon(bill.status)}
                  {bill.status}
                </span>
                {bill.status === "PENDING" && user.role !== "ADMIN" && (
                  <button onClick={() => openPaymentModal(bill)} className="btn-primary">
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {getFilteredBills().length === 0 && (
        <div className="text-center py-12">
          <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No bills found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {user.role === "ADMIN" ? "No bills match the current filter." : "You have no maintenance bills."}
          </p>
        </div>
      )}

      {/* Payment Modal */}
      {paymentModal && selectedBill && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Pay Bill - {selectedBill.month}</h2>
            <div className="mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Amount:</span>
                <span className="text-lg font-semibold text-gray-900">${selectedBill.amount}</span>
              </div>
            </div>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Payment Mode</label>
                <select
                  className="input-field mt-1"
                  value={paymentData.payment_mode}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_mode: e.target.value })}
                >
                  <option value="Online">Online</option>
                  <option value="Cash">Cash</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Transaction ID</label>
                <input
                  type="text"
                  required
                  className={`input-field mt-1 ${errors.transaction_id ? 'border-red-500' : ''}`}
                  placeholder="Enter transaction ID"
                  value={paymentData.transaction_id}
                  onChange={(e) => {
                    setPaymentData({ ...paymentData, transaction_id: e.target.value })
                    if (errors.transaction_id) setErrors({ ...errors, transaction_id: null })
                  }}
                />
                {errors.transaction_id && (
                  <p className="text-red-500 text-sm mt-1">{errors.transaction_id}</p>
                )}
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setPaymentModal(false)
                    setSelectedBill(null)
                    setErrors({})
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Pay ${selectedBill.amount}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Bill Modal */}
      {createModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Create New Bill</h2>
            <form onSubmit={handleCreateBill} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Amount</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  className={`input-field mt-1 ${errors.amount ? 'border-red-500' : ''}`}
                  placeholder="Enter amount"
                  value={newBill.amount}
                  onChange={(e) => {
                    setNewBill({ ...newBill, amount: e.target.value })
                    if (errors.amount) setErrors({ ...errors, amount: null })
                  }}
                />
                {errors.amount && (
                  <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Month</label>
                <input
                  type="text"
                  className={`input-field mt-1 ${errors.month ? 'border-red-500' : ''}`}
                  placeholder="e.g., January 2024"
                  value={newBill.month}
                  onChange={(e) => {
                    setNewBill({ ...newBill, month: e.target.value })
                    if (errors.month) setErrors({ ...errors, month: null })
                  }}
                />
                {errors.month && (
                  <p className="text-red-500 text-sm mt-1">{errors.month}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input
                  type="date"
                  className={`input-field mt-1 ${errors.dueDate ? 'border-red-500' : ''}`}
                  value={newBill.dueDate}
                  onChange={(e) => {
                    setNewBill({ ...newBill, dueDate: e.target.value })
                    if (errors.dueDate) setErrors({ ...errors, dueDate: null })
                  }}
                />
                {errors.dueDate && (
                  <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  className="input-field mt-1"
                  placeholder="Optional description"
                  value={newBill.description}
                  onChange={(e) => setNewBill({ ...newBill, description: e.target.value })}
                  rows="3"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setCreateModal(false)
                    setNewBill({ amount: "", dueDate: "", month: "", description: "", flatId: "", userId: "" })
                    setErrors({})
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Bill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

}
