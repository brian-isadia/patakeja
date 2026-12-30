import { LISTING_STATUS_LABELS, type ListingStatus } from "@/lib/homes/types";

const STATUS_DOT_COLORS: Record<ListingStatus, string> = {
  available: "#2f7d4f",
  booked: "#b54a25",
  occupied: "#58655c",
};

export function StatusPill({
  status,
  className = "",
}: {
  status: ListingStatus;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium text-forest shadow-sm ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: STATUS_DOT_COLORS[status] }}
      />
      {LISTING_STATUS_LABELS[status]}
    </span>
  );
}
