import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Logo from '../../components/common/Logo'
import { AlertCircle, Loader2 } from 'lucide-react'

export default function GoogleCallback() {
  const { login, refreshUser } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const handleCallback = async () => {
      try {
        const params = new URLSearchParams(window.location.search)
        const token = params.get('token')
        const userRaw = params.get('user')
        const errorParam = params.get('error')
        const errorDescription = params.get('error_description')
        const redirectParam = params.get('redirect')

        // Handle error from backend
        if (errorParam) {
          console.error('Google auth error:', errorParam, errorDescription)
          if (!isMounted) return
          setError(errorDescription || errorParam || 'Google authentication failed')
          setLoading(false)
          setTimeout(() => navigate('/login?error=google_failed', { replace: true }), 3000)
          return
        }

        // Validate token exists
        if (!token) {
          console.error('No token in callback URL')
          if (!isMounted) return
          setError('Authentication failed: No token received')
          setLoading(false)
          setTimeout(() => navigate('/login?error=google_failed', { replace: true }), 3000)
          return
        }

        let userData = null

        // Parse user data from URL if provided
        if (userRaw) {
          try {
            userData = JSON.parse(userRaw)
          } catch (parseError) {
            console.error('Failed to parse user data:', parseError)
            // Continue anyway - we can fetch user data
          }
        }

        if (userData) {
          login(userData, token)
        } else {
          await refreshUser(token)
        }

        // Clean up URL
        window.history.replaceState({}, '', '/')

        // Get redirect URL
        const redirect =
          redirectParam ||
          localStorage.getItem('te_auth_redirect') ||
          '/'
        localStorage.removeItem('te_auth_redirect')

        if (!isMounted) return

        // Navigate to redirect URL
        navigate(redirect, { replace: true })

      } catch (err) {
        console.error('Google auth error:', err)
        if (!isMounted) return
        setError(err.message || 'Authentication failed. Please try again.')
        setLoading(false)
        setTimeout(() => navigate('/login?error=google_failed', { replace: true }), 3000)
      }
    }

    handleCallback()

    return () => {
      isMounted = false
    }
  }, [login, navigate, refreshUser])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white via-blue-50/30 to-purple-50/20">
        <div className="mb-8">
          <Logo size="xl" asLink={false} />
        </div>

        <div className="relative">
          <div className="w-12 h-12 border-4 border-blue-100 rounded-full" />
          <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-blue-600 rounded-full animate-spin" />
        </div>

        <p className="mt-6 text-sm font-medium text-gray-500 uppercase tracking-wider">
          Completing sign in...
        </p>

        <div className="flex gap-1.5 mt-3">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white via-red-50/30 to-gray-50">
        <div className="mb-8">
          <Logo size="xl" asLink={false} />
        </div>

        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={32} className="text-red-500" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2">Authentication Failed</h2>
        <p className="text-sm text-gray-500 text-center max-w-sm mb-6 px-4">
          {error}
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Loader2 size={16} className="animate-spin" />
          <span>Redirecting to login...</span>
        </div>
      </div>
    )
  }

  return null
}
