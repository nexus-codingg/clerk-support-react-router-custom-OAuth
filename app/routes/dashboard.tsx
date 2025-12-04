import { useUser } from '@clerk/react-router'
import { useNavigate } from 'react-router'
import type { Route } from './+types/dashboard'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Dashboard - Clerk + React Router' },
    { name: 'description', content: 'Your account dashboard' },
  ]
}

export default function DashboardPage() {
  const { isLoaded, isSignedIn, user } = useUser()
  const navigate = useNavigate()

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isSignedIn) {
    navigate('/sign-in')
    return null
  }

  const primaryEmail = user.emailAddresses.find(
    (email) => email.id === user.primaryEmailAddressId
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0A66C2] to-[#004182] px-6 py-8">
            <h1 className="text-3xl font-bold text-white">Dashboard</h1>
            <p className="mt-2 text-blue-100">Welcome to your account</p>
          </div>

          {/* User Information */}
          <div className="px-6 py-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Account Information
              </h2>
              <div className="space-y-4">
                {/* Name */}
                <div className="border-b border-gray-200 pb-4">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Full Name
                  </label>
                  <p className="text-lg text-gray-900">
                    {user.fullName || 'Not provided'}
                  </p>
                </div>

                {/* Email */}
                <div className="border-b border-gray-200 pb-4">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Email Address
                  </label>
                  <p className="text-lg text-gray-900">
                    {primaryEmail?.emailAddress || 'Not provided'}
                  </p>
                </div>

                {/* User ID */}
                <div className="border-b border-gray-200 pb-4">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    User ID
                  </label>
                  <p className="text-lg text-gray-900 font-mono break-all">
                    {user.id}
                  </p>
                </div>

                {/* Username */}
                {user.username && (
                  <div className="border-b border-gray-200 pb-4">
                    <label className="block text-sm font-medium text-gray-500 mb-1">
                      Username
                    </label>
                    <p className="text-lg text-gray-900">
                      {user.username}
                    </p>
                  </div>
                )}

                {/* Account Created */}
                <div className="pb-4">
                  <label className="block text-sm font-medium text-gray-500 mb-1">
                    Account Created
                  </label>
                  <p className="text-lg text-gray-900">
                    {new Date(user.createdAt || '').toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-gray-200">
              <button
                onClick={() => navigate('/')}
                className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0A66C2] rounded-lg hover:bg-[#004182] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0A66C2]"
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
