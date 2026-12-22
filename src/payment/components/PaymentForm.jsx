import { useState } from "react";
import { PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Lock } from "lucide-react";
import CheckoutButton from "./CheckoutButton";
import { formatMoney } from "@/utils/formmatters";
import useAuth from "@/hooks/useAuth";

export default function PaymentForm({ amount, currency, orderId, onComplete, onBack }) {
  const {user} = useAuth()
  const stripe = useStripe();
  const elements = useElements();
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setSubmitting(true);
    setError(null);

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        payment_method_data: {
          billing_details: {
            name: user.name,
            address: {
              line1: user?.location?.address,
              city: user?.location?.city,
              state: user?.location?.state,
              postal_code: user?.location?.postalCode,
              country: user?.location?.countryCode,
            },
          },
        },
        return_url: `${window.location.origin}/checkout/return?order=${orderId}`,
      },
      redirect: "if_required",
    });

    if (stripeError) {
      setError(stripeError.message);
      setSubmitting(false);
      return;
    }

    onComplete(paymentIntent.status === "succeeded" ? "succeeded" : "processing");
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement onReady={() => setReady(true)} options={{ layout: "tabs" }} />

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Sticky so the pay button stays reachable on small screens */}
      <div className="sticky bottom-0 -mx-1 space-y-2 bg-[#f0ede6] px-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] pt-3">
        <CheckoutButton type="submit" loading={submitting} disabled={!stripe || !ready}>
          Pay {formatMoney(amount, currency)}
        </CheckoutButton>
        <CheckoutButton variant="secondary" onClick={onBack} disabled={submitting}>
          Change tickets
        </CheckoutButton>
        <p className="flex items-center justify-center gap-1.5 text-xs text-[#1a1814]/60">
          <Lock className="size-3" aria-hidden /> Secured by Stripe
        </p>
      </div>
    </form>
  );
}
