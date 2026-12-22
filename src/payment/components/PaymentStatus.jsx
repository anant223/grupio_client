import { CheckCircle2, Clock, XCircle } from "lucide-react";
import CheckoutButton from "./CheckoutButton";

const CONFIG = {
  succeeded: {
    Icon: CheckCircle2,
    color: "text-emerald-600",
    heading: "You're going!",
    body: "Payment received. Your tickets will show up in My tickets shortly.",
  },
  processing: {
    Icon: Clock,
    color: "text-amber-600",
    heading: "Payment processing",
    body: "Your bank is still confirming. We'll add your tickets as soon as it clears, no need to pay again.",
  },
  
  failed: {
    Icon: XCircle,
    color: "text-red-600",
    heading: "Payment didn't go through",
    body: "You haven't been charged. Try again or use a different payment method.",
  },
};

export default function PaymentStatus({ status, onPrimary, primaryLabel, onSecondary, secondaryLabel }) {
  const { Icon, color, heading, body } = CONFIG[status] ?? CONFIG.failed;

  return (
    <div className="flex flex-col items-center gap-3 py-6 text-center" role="status">
      <Icon className={`size-14 ${color}`} aria-hidden />
      <h2 className="text-xl font-semibold">{heading}</h2>
      <p className="max-w-xs text-sm text-[#1a1814]/70">{body}</p>
      <div className="mt-3 w-full space-y-2">
        <CheckoutButton onClick={onPrimary}>{primaryLabel}</CheckoutButton>
        {onSecondary && (
          <CheckoutButton variant="secondary" onClick={onSecondary}>
            {secondaryLabel}
          </CheckoutButton>
        )}
      </div>
    </div>
  );
}
