import { useStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Link } from "react-router-dom"
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff } from 'lucide-react'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { authenticate } = useStore()
  const navigate = useNavigate()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      await authenticate('signup', email, password)
      navigate('/', { replace: true })
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left side - Image (reversed on sign-up) */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <div 
          className="absolute inset-0 bg-cover bg-[65%_center]"
          style={{ backgroundImage: 'url(/images/material-pistachio.jpg)' }}
        />
        <div className="absolute inset-0 bg-charcoal/20" />
        <div className="absolute bottom-12 left-12 right-12">
          <p className="font-serif text-4xl text-cream italic leading-tight">
            {"Join the community of design enthusiasts."}
          </p>
          <p className="text-cream/70 mt-4">Exclusive access to new collections and limited pieces.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          {/* Back to home */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-sm text-charcoal/60 hover:text-charcoal transition-colors mb-12"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to store
          </Link>

          {/* Logo */}
          <Link to="/" className="font-serif text-3xl tracking-[0.2em] text-charcoal block mb-2">
            FORMA
          </Link>
          <p className="text-charcoal/60 mb-10">Create your account to get started.</p>

          {/* Email Form */}
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
                Email address
              </label>
              <Input
                id="email" autoComplete="email"
                type="email"
                placeholder="you@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 rounded-xl border-charcoal/20 focus:border-charcoal focus:ring-charcoal/10 bg-white"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-charcoal mb-2">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password" autoComplete="new-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 rounded-xl border-charcoal/20 focus:border-charcoal focus:ring-charcoal/10 bg-white pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p className="text-xs text-charcoal/50 mt-1.5">Must be at least 8 characters</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-charcoal mb-2">
                Confirm password
              </label>
              <Input
                id="confirmPassword" autoComplete="new-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 rounded-xl border-charcoal/20 focus:border-charcoal focus:ring-charcoal/10 bg-white"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-100">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <Button 
              type="submit" 
              className="w-full h-12 rounded-full bg-charcoal hover:bg-charcoal/90 text-cream font-medium" 
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-cream/20 border-t-cream rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                'Create account'
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-charcoal/60">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-charcoal font-medium hover:underline">
              Sign in
            </Link>
          </p>

          <p className="mt-6 text-center text-xs text-charcoal/40">
            By creating an account, you agree to our{' '}
            <Link to="#" className="underline hover:text-charcoal/60">Terms of Service</Link>
            {' '}and{' '}
            <Link to="#" className="underline hover:text-charcoal/60">Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
