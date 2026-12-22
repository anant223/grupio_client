import { Elements } from "@stripe/react-stripe-js";
import {getStripe} from "@/lib/stripe";
import { stripeAppearance } from "@/lib/stripeAppearance";

export default function StripeProvider({ clientSecret, children }) {
  return (
    <Elements
      stripe={getStripe()}
      options={{ clientSecret, appearance: stripeAppearance }}
    >
      {children}
    </Elements>
  );
}
