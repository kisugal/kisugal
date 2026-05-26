import { createFileRoute } from '@tanstack/react-router'
import { api } from '../../lib/api'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../components/ui/card'
import { useEffect, useState } from 'react'

type User = {
  id: string
  name: string
  email: string
}

function UserPage() {
  const { id } = Route.useParams()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.users({ id }).get()
      .then((res) => {
        if (res.status === 200) {
          setUser(res.data as User)
        } else if (res.status === 404) {
          setError('User not found')
        } else {
          setError('Something went wrong')
        }
      })
      .catch(() => setError('Failed to connect to server'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="flex justify-center items-center min-h-screen">Loading...</div>

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500 text-lg">{error}</p>
        <a href="/" className="mt-4 text-blue-600 underline">Go back home</a>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">No user data</p>
      </div>
    )
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">User ID: {user.id}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export const Route = createFileRoute('/users/$id')({
  component: UserPage,
})