import { Loader2 } from "lucide-react";

export default function CheckoutButton({
  children,
  loading = false,
  variant = "primary",
  type = "button",
  className = "",
  ...props
}) {
  const styles =
    variant === "primary"
      ? "bg-[#D85A30] text-white hover:bg-[#c24f28] disabled:bg-[#D85A30]/50"
      : "border border-[#1a1814]/15 bg-white text-[#1a1814] hover:bg-[#1a1814]/5 disabled:opacity-50";

  return (
    <button
      type={type}
      {...props}
      disabled={loading || props.disabled}
      className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A30] disabled:cursor-not-allowed ${styles} ${className}`}
    >
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}
