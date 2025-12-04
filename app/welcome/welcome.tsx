import { useUser } from '@clerk/react-router'
import { Link } from 'react-router'
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  const { isSignedIn } = useUser()
  
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
        <header className="flex flex-col items-center gap-9">
          <div className="w-[500px] max-w-[100vw] p-4">
            <img
              src={logoLight}
              alt="React Router"
              className="block w-full dark:hidden"
            />
            <img
              src={logoDark}
              alt="React Router"
              className="hidden w-full dark:block"
            />
          </div>
        </header>
        <div className="max-w-[500px] w-full space-y-6 px-4">
          {isSignedIn ? (
            <div className="rounded-3xl border border-gray-200 p-8 dark:border-gray-700 space-y-6 bg-white dark:bg-gray-800">
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  You&apos;re signed in! 🎉
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Check out the dashboard for more info about your account.
                </p>
              </div>
              <Link
                to="/dashboard"
                className="block w-full text-center px-6 py-3 text-sm font-semibold text-white bg-[#0A66C2] rounded-lg hover:bg-[#004182] transition-colors"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="rounded-3xl border border-gray-200 p-8 dark:border-gray-700 space-y-6 bg-white dark:bg-gray-800">
              <div className="text-center space-y-3">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  Welcome!
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Sign in to get started with your account.
                </p>
              </div>
              <div className="space-y-3">
                <Link
                  to="/sign-in"
                  className="block w-full text-center px-6 py-3 text-sm font-semibold text-white bg-[#0A66C2] rounded-lg hover:bg-[#004182] transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/sign-up"
                  className="block w-full text-center px-6 py-3 text-sm font-semibold text-[#0A66C2] bg-white border-2 border-[#0A66C2] rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

