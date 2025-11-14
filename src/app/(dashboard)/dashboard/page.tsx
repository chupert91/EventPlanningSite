// src/app/(dashboard)/dashboard/page.tsx
'use client'

import { useSession } from 'next-auth/react'
import Link from 'next/link'
import {
  FileText,
  Upload,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  ArrowRight,
  Building,
  Zap
} from 'lucide-react'

// Mock data - will be replaced with real data from API
const stats = [
  { name: 'Total Jobs', value: '24', change: '+12%', icon: FileText, color: 'blue' },
  { name: 'Components Found', value: '1,284', change: '+23%', icon: Building, color: 'green' },
  { name: 'Credits Used', value: '8/10', change: '80%', icon: Zap, color: 'yellow' },
  { name: 'Time Saved', value: '42 hrs', change: 'This month', icon: Clock, color: 'purple' },
]

const recentJobs = [
  {
    id: 1,
    name: '1353 Castle Hill Ave',
    status: 'completed',
    floors: 10,
    components: 520,
    createdAt: '2 hours ago'
  },
  {
    id: 2,
    name: 'Madison Square Tower',
    status: 'processing',
    floors: 8,
    components: null,
    createdAt: '5 hours ago'
  },
  {
    id: 3,
    name: 'Brooklyn Medical Center',
    status: 'completed',
    floors: 12,
    components: 832,
    createdAt: '1 day ago'
  },
]

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <div className="p-6 lg:p-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {session?.user?.name}!
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Here's what's happening with your HVAC takeoffs today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          const colorClasses = {
            blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
            green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
            yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
            purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
          }[stat.color]

          return (
            <div
              key={stat.name}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
            >
              <div className="flex items-center">
                <div className={`rounded-lg p-3 ${colorClasses}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                {stat.change} from last month
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <div className="space-y-3">
              <Link
                href="/dashboard/jobs/new"
                className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
              >
                <div className="flex items-center">
                  <Upload className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      Upload New PDF
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Start a new HVAC takeoff
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </Link>

              <Link
                href="/dashboard/jobs"
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-600 dark:text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      View All Jobs
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Manage your takeoff history
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Jobs
              </h2>
              <Link
                href="/dashboard/jobs"
                className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
              >
                View all →
              </Link>
            </div>
            <div className="space-y-3">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex items-center">
                    <div className={`h-2 w-2 rounded-full mr-3 ${
                      job.status === 'completed'
                        ? 'bg-green-500'
                        : job.status === 'processing'
                        ? 'bg-yellow-500 animate-pulse'
                        : 'bg-gray-400'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {job.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {job.floors} floors • {job.components ? `${job.components} components` : 'Processing...'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {job.createdAt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started Guide - Show if no jobs */}
      {recentJobs.length === 0 && (
        <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            🚀 Ready to start your first takeoff?
          </h3>
          <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
            Upload a PDF floor plan and our AI will automatically identify and count all HVAC components.
          </p>
          <Link
            href="/dashboard/jobs/new"
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Upload Your First PDF
          </Link>
        </div>
      )}

      {/* Subscription Banner - Show if free tier */}
      {session?.user?.subscriptionTier === 'free' && (
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">
                Upgrade to Pro for Unlimited Takeoffs
              </h3>
              <p className="text-sm opacity-90">
                You have 2 credits remaining this month. Upgrade now for unlimited processing and priority support.
              </p>
            </div>
            <Link
              href="/dashboard/billing"
              className="flex-shrink-0 inline-flex items-center px-4 py-2 border border-white/20 rounded-md shadow-sm text-sm font-medium text-white bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Upgrade Plan
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}