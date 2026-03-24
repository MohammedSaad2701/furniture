import Link from 'next/link'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-terracotta/20 flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="h-8 w-8 text-terracotta" />
        </div>
        
        <Link href="/" className="font-serif text-2xl tracking-[0.2em] text-charcoal block mb-4">
          FORMA
        </Link>
        
        <h1 className="font-serif text-3xl text-charcoal mb-4">Authentication Error</h1>
        
        <p className="text-charcoal/60 mb-8">
          Something went wrong during authentication. This could be due to an expired link or an issue with your account.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="rounded-full px-8 bg-charcoal hover:bg-charcoal/90">
            <Link href="/auth/login">
              Try again
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full px-8">
            <Link href="/">
              Back to store
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
