import { AuthenticateWithRedirectCallback } from '@clerk/react-router'
import type { Route } from './+types/sso-callback'

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Authenticating...' },
  ]
}

export default function SSOCallbackPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-[#0A66C2] border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
        <p className="mt-4 text-lg font-medium text-gray-900">Completing sign in...</p>
        <p className="mt-2 text-sm text-gray-600">Please wait while we authenticate you.</p>
      </div>
      <AuthenticateWithRedirectCallback continueSignUpUrl="/sign-in/continue" />
      {/* Required for sign-up flows - Clerk's bot sign-up protection is enabled by default */}
      <div id="clerk-captcha" />
    </div>
  )
}
