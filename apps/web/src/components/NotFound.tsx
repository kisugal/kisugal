import { Link } from '@tanstack/react-router'

interface NotFoundProps {
  message?: string
  showHomeLink?: boolean
}

export function NotFound({
  message = "The page you're looking for doesn't exist.",
  showHomeLink = true,
}: NotFoundProps) {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-7xl font-extrabold tracking-tight text-gray-200 sm:text-9xl">
        404
      </h1>
      <p className="mt-6 max-w-md text-lg text-gray-600">{message}</p>
      {showHomeLink && (
        <Link
          to="/"
          className="mt-8 inline-flex items-center rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
        >
          ← Back to Home
        </Link>
      )}
    </div>
  )
}