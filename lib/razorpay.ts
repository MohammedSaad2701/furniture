/**
 * Utility to handle Razorpay frontend integration.
 * This script ensures the Razorpay checkout script is loaded and provides 
 * a function to trigger the payment modal.
 */

export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

interface RazorpayOptions {
  amount: number;
  currency: string;
  orderId: string;
  name?: string;
  description?: string;
  email?: string;
  onSuccess: (response: any) => void;
  onCancel?: () => void;
}

export const openRazorpayModal = (options: RazorpayOptions) => {
  const rzpOptions = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: options.amount,
    currency: options.currency,
    name: options.name || "Furniture Store",
    description: options.description || "Order Payment",
    order_id: options.orderId,
    handler: (response: any) => {
      options.onSuccess(response);
    },
    prefill: {
      name: "Customer",
      email: options.email || "customer@example.com",
    },
    theme: {
      color: "#1A1A1A",
    },
    modal: {
      ondismiss: () => {
        if (options.onCancel) {
          options.onCancel();
        }
      },
    },
  };

  const rzp = new (window as any).Razorpay(rzpOptions);
  rzp.open();
};
