import { lazy, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import CheckoutButton from "./CheckoutButton";
import { formatPrice } from "@/lib/formatPrice";

const TicketCheckout = lazy(() => import("./TicketCheckout"));

export default function BuyTicketButton({ event }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  

  const eventId = event._id;
  const title = event.title;
  const unitAmount = event.price * 100; 
  const ticketsLeft = event.availableTickets ?? event.totalTickets;

  if (ticketsLeft <= 0) {
    return <CheckoutButton disabled>Sold out</CheckoutButton>;
  }

  return (
    <>
      <CheckoutButton
        onClick={() => {
          console.log("Clicked!");
          setOpen(true);
        }}
      >
        Get tickets · {formatPrice(unitAmount, "inr")}
      </CheckoutButton>

      {open && (
        <Suspense fallback={null}>
          <TicketCheckout
            open={open}
            onOpenChange={setOpen}
            eventId={eventId}
            title={title}
            unitAmount={unitAmount}
            ticketsLeft={ticketsLeft}
            onViewTickets={() => navigate("/my-tickets")}
          />
        </Suspense>
      )}
    </>
  );
}
