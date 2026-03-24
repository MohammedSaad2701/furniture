import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-6">
          <Mail className="h-8 w-8 text-sage" />
        </div>
        
        <Link href="/" className="font-serif text-2xl tracking-[0.2em] text-charcoal block mb-4">
          FORMA
        </Link>
        
        <h1 className="font-serif text-3xl text-charcoal mb-4">Check your email</h1>
        
        <p className="text-charcoal/60 mb-8">
          {"We've sent you a confirmation link. Please check your email and click the link to activate your account."}
        </p>
        
        <Button asChild variant="outline" className="rounded-full px-8">
          <Link href="/auth/login">
            Back to sign in
          </Link>
        </Button>
      </div>
    </div>
  )
}
