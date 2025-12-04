'use client'

import { useState } from 'react'
import { useSignUp } from '@clerk/react-router'
import { useNavigate } from 'react-router'
import type { Route } from './+types/sign-in.continue'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Complete Sign Up - Clerk + React Router' },
    { name: 'description', content: 'Complete your account setup' },
  ]
}

export default function ContinuePage() {
  const navigate = useNavigate()
  const { isLoaded, signUp, setActive } = useSignUp()
  const [formData, setFormData] = useState<Record<string, string>>({})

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

  // Protect the page from users who are not in the sign-up flow
  if (!signUp?.id) {
    navigate('/sign-in')
    return null
  }

  const status = signUp?.status
  const missingFields = signUp?.missingFields ?? []

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      // Update the SignUp object with the missing fields
      const res = await signUp?.update(formData)

      if (res?.status === 'complete') {
        await setActive({
          session: res.createdSessionId,
          navigate: async ({ session }) => {
            if (session?.currentTask) {
              console.log(session?.currentTask)
              navigate('/sign-in/tasks')
              return
            }
            navigate('/dashboard')
          },
        })
      }
    } catch (err) {
      console.error('Error completing sign-up:', JSON.stringify(err, null, 2))
    }
  }

  if (status === 'missing_requirements') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Complete your profile</h1>
            <p className="mt-2 text-sm text-gray-600">
              We need a bit more information to complete your sign-up.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {missingFields.map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}:
                </label>
                <input
                  type="text"
                  value={formData[field] || ''}
                  onChange={(e) => handleChange(field, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent"
                  required
                />
              </div>
            ))}

            {/* Required for sign-up flows - Clerk's bot sign-up protection is enabled by default */}
            <div id="clerk-captcha" />

            <button
              type="submit"
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-[#0A66C2] rounded-lg hover:bg-[#004182] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0A66C2]"
            >
              Complete Sign Up
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Handle other statuses if needed
  return (
    <>
      {/* Required for sign-up flows - Clerk's bot sign-up protection is enabled by default */}
      <div id="clerk-captcha" />
    </>
  )
}
