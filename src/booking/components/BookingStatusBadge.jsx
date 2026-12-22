const STYLES = {
  confirmed: "bg-emerald-100 text-emerald-800",
  checked_in: "bg-sky-100 text-sky-800",
  refunded: "bg-red-100 text-red-800",
};

const LABELS = {
  confirmed: "Confirmed",
  checked_in: "Checked in",
  refunded: "Refunded",
};

export default function BookingStatusBadge({ status, checkedInAt }) {
  const key =
    status === "refunded"
      ? "refunded"
      : checkedInAt
        ? "checked_in"
        : "confirmed";

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${STYLES[key]}`}
    >
      {LABELS[key]}
    </span>
  );
}
