"use client"

import Image from "next/image"
import { X, Minus, Plus, ShoppingBag, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { loadRazorpayScript, openRazorpayModal } from "@/lib/razorpay"

export function CartDrawer() {
  const { items, removeItem, updateQuantity, total, isOpen, setIsOpen } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleCheckout = async () => {
    if (items.length === 0) return
    setIsProcessing(true)

    try {
      // 1. Load Razorpay script
      const scriptLoaded = await loadRazorpayScript()
      if (!scriptLoaded) {
        throw new Error("Failed to load Razorpay SDK. Please check your internet connection.")
      }

      // 2. Create order on the server
      const response = await fetch("/api/razorpay-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: total }),
      })

      const orderData = await response.json()

      if (!response.ok) {
        throw new Error(orderData.error || "Failed to create order")
      }

      // 3. Open Razorpay modal
      openRazorpayModal({
        amount: orderData.amount,
        currency: orderData.currency,
        orderId: orderData.id,
        onSuccess: (response: any) => {
          alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`)
          setIsOpen(false)
        },
        onCancel: () => {
          setIsProcessing(false)
        }
      })
    } catch (error: any) {
      console.error("Checkout error:", error)
      alert(error.message || "An error occurred during checkout")
      setIsProcessing(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-charcoal/60 backdrop-blur-sm z-50 transition-all duration-500",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 w-full max-w-md bg-cream z-50 shadow-2xl transition-transform duration-500 ease-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-charcoal/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-charcoal/5 flex items-center justify-center">
              <ShoppingBag className="h-5 w-5 text-charcoal/70" />
            </div>
            <div>
              <h2 className="font-serif text-xl">Your Cart</h2>
              <p className="text-xs text-muted-foreground">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsOpen(false)}
            className="rounded-full hover:bg-charcoal/5"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <div className="w-20 h-20 rounded-full bg-charcoal/5 flex items-center justify-center mb-6">
                <ShoppingBag className="h-8 w-8 text-charcoal/30" />
              </div>
              <p className="text-charcoal/70 font-medium">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-2 max-w-[200px]">
                Explore our collection and find something beautiful.
              </p>
              <Button
                variant="outline"
                className="mt-6 rounded-full"
                onClick={() => setIsOpen(false)}
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {items.map((item, index) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 animate-in slide-in-from-right-5 duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative w-24 h-28 rounded-2xl overflow-hidden flex-shrink-0 bg-charcoal/5">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-medium text-sm truncate">{item.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.material}
                        </p>
                      </div>
                      <button
                        className="text-xs text-muted-foreground hover:text-destructive transition-colors p-1 -m-1"
                        onClick={() => removeItem(item.id)}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1 bg-charcoal/5 rounded-full p-1">
                        <button
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm w-6 text-center font-medium">{item.quantity}</span>
                        <button
                          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-charcoal/10 bg-background/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-serif text-2xl">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-5">
              Secure payments powered by Razorpay
            </p>
            <button 
              className="w-full bg-charcoal text-cream py-4 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-charcoal/90 disabled:opacity-50 transition-colors group"
              onClick={handleCheckout}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <button 
              className="w-full text-center text-sm text-muted-foreground mt-3 hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}


