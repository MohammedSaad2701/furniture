import { api } from "@/lib/store"
import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const [error, setError] = useState("")
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api('newsletter', { email })
      setIsSubmitted(true)
      setEmail("")
    } catch {
      setError("Could not save your email. Please try again.")
    }
  }

  return (
    <section className="py-24 lg:py-36 bg-background relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-balance">
          Embrace the essence of <span className="italic text-charcoal/70">understated elegance.</span>
        </h2>
        <p className="text-muted-foreground mt-5 text-base sm:text-lg max-w-md mx-auto">
          Be the first to experience new releases, design stories, and exclusive limited editions.
        </p>

        {isSubmitted ? (
          <div className="mt-10 py-6 px-8 bg-sage/10 rounded-2xl border border-sage/20 inline-flex items-center gap-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center">
              <Check className="h-5 w-5 text-sage" />
            </div>
            <p className="text-foreground font-medium">
              Welcome to the FORMA family.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 max-w-lg mx-auto">
            <div 
              className={cn(
                "relative flex items-center rounded-full border-2 transition-all duration-300 bg-background",
                isFocused 
                  ? "border-charcoal shadow-lg shadow-charcoal/5" 
                  : "border-border hover:border-charcoal/30"
              )}
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="flex-1 bg-transparent px-6 py-4 text-base placeholder:text-muted-foreground/60 focus:outline-none"
                required
              />
              <button 
                type="submit" 
                className={cn(
                  "m-1.5 h-11 px-6 rounded-full font-medium text-sm flex items-center gap-2 transition-all duration-300",
                  email 
                    ? "bg-charcoal text-cream hover:bg-charcoal/90" 
                    : "bg-charcoal/10 text-charcoal/40 cursor-not-allowed"
                )}
                disabled={!email}
              >
                <span className="hidden sm:inline">Subscribe</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            {error && <p role="alert">{error}</p>}
          </form>
        )}

        <p className="text-xs text-muted-foreground/70 mt-5">
          We respect your privacy. Unsubscribe at any time.{" "}
          <a href="#" className="underline underline-offset-2 hover:text-foreground transition-colors">
            Privacy Policy
          </a>
        </p>
      </div>
    </section>
  )
}
