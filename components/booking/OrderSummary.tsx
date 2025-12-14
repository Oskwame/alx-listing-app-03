import type { BookingDetails } from "@/interfaces";

type Props = {
  bookingDetails: BookingDetails;
};

export default function OrderSummary({ bookingDetails }: Props) {
  const formatPrice = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  const subtotal = bookingDetails.price * bookingDetails.totalNights;
  const total = subtotal + bookingDetails.bookingFee;

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black">
      <div className="text-lg font-semibold">Order summary</div>
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>{bookingDetails.propertyName}</div>
          <div className="text-sm">{bookingDetails.totalNights} nights</div>
        </div>
        <div className="text-sm text-foreground/70">Starting {bookingDetails.startDate}</div>
        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between">
            <div>Subtotal</div>
            <div>{formatPrice(subtotal)}</div>
          </div>
          <div className="flex items-center justify-between">
            <div>Booking fee</div>
            <div>{formatPrice(bookingDetails.bookingFee)}</div>
          </div>
          <div className="flex items-center justify-between border-t pt-3 font-semibold">
            <div>Total</div>
            <div>{formatPrice(total)}</div>
          </div>
        </div>
        <button className="mt-6 w-full rounded-md bg-green-600 px-4 py-2 text-white">Proceed to pay</button>
      </div>
    </div>
  );
}
