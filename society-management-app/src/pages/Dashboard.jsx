"use client"

import { useState, useEffect } from "react"
import { useAuth } from "../contexts/AuthContext"
import { Building, CreditCard, MessageSquare, Bell, Users, UserCheck, TrendingUp, AlertCircle } from "lucide-react"

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalFlats: 0,
    pendingBills: 0,
    activeComplaints: 0,
    recentNotices: 0,
    totalUsers: 0,
    activeVisitors: 0,
  })

  useEffect(() => {
    // Fetch dashboard stats based on user role
    fetchDashboardStats()
  }, [user])

  const fetchDashboardStats = async () => {
    // This would be replaced with actual API calls
    setStats({
      totalFlats: 120,
      pendingBills: 15,
      activeComplaints: 8,
      recentNotices: 3,
      totalUsers: 250,
      activeVisitors: 5,
    })
  }

  const getStatsForRole = () => {
    switch (user?.role) {
      case "admin":
        return [
          { name: "Total Flats", value: stats.totalFlats, icon: Building, color: "bg-blue-500" },
          { name: "Total Users", value: stats.totalUsers, icon: Users, color: "bg-green-500" },
          { name: "Pending Bills", value: stats.pendingBills, icon: CreditCard, color: "bg-yellow-500" },
          { name: "Active Complaints", value: stats.activeComplaints, icon: MessageSquare, color: "bg-red-500" },
        ]
      case "resident":
        return [
          { name: "Pending Bills", value: stats.pendingBills, icon: CreditCard, color: "bg-yellow-500" },
          { name: "My Complaints", value: stats.activeComplaints, icon: MessageSquare, color: "bg-red-500" },
          { name: "Recent Notices", value: stats.recentNotices, icon: Bell, color: "bg-blue-500" },
        ]
      case "security":
        return [
          { name: "Active Visitors", value: stats.activeVisitors, icon: UserCheck, color: "bg-green-500" },
          { name: "Today's Entries", value: 12, icon: TrendingUp, color: "bg-blue-500" },
        ]
      default:
        return []
    }
  }

  const roleStats = getStatsForRole()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
        <p className="text-gray-600">Here's what's happening in your society today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {roleStats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className={`p-3 rounded-lg ${stat.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Notices</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Bell className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Water Supply Maintenance</p>
                <p className="text-sm text-gray-500">Scheduled for tomorrow 10 AM - 2 PM</p>
                <p className="text-xs text-gray-400">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Bell className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">Society Meeting</p>
                <p className="text-sm text-gray-500">Monthly meeting on Sunday at 6 PM</p>
                <p className="text-xs text-gray-400">1 day ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {user?.role === "resident" && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <MessageSquare className="h-5 w-5 text-blue-500" />
                    <span className="text-sm font-medium">File a Complaint</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium">Pay Maintenance</span>
                  </div>
                </button>
              </>
            )}
            {user?.role === "security" && (
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                <div className="flex items-center space-x-3">
                  <UserCheck className="h-5 w-5 text-green-500" />
                  <span className="text-sm font-medium">Add Visitor</span>
                </div>
              </button>
            )}
            {user?.role === "admin" && (
              <>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-5 w-5 text-blue-500" />
                    <span className="text-sm font-medium">Post Notice</span>
                  </div>
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-purple-500" />
                    <span className="text-sm font-medium">Manage Users</span>
                  </div>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Alerts */}
      {user?.role === "admin" && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Pending Approvals</h3>
              <p className="text-sm text-yellow-700">You have 3 new user registrations waiting for approval.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
