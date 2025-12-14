type Props = { startDate?: string };

export default function BookingForm({ startDate }: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm dark:border-white/10 dark:bg-black">
      <div className="text-lg font-semibold">Guest and payment details</div>
      <form className="mt-4 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">First Name</label>
            <input
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Last Name</label>
            <input
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Phone Number</label>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
            />
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold">Payment Information</div>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium">Card Number</label>
              <input
                name="cardNumber"
                type="text"
                inputMode="numeric"
                autoComplete="cc-number"
                required
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Expiration Date</label>
              <input
                name="cardExpiry"
                type="month"
                autoComplete="cc-exp"
                required
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">CVV</label>
              <input
                name="cardCvv"
                type="password"
                inputMode="numeric"
                autoComplete="cc-csc"
                required
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold">Billing Address</div>
          <div className="mt-3 space-y-4">
            <div>
              <label className="block text-sm font-medium">Street Address</label>
              <input
                name="street"
                type="text"
                autoComplete="address-line1"
                required
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Apt/Suite</label>
              <input
                name="apt"
                type="text"
                autoComplete="address-line2"
                className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">City</label>
                <input
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">State</label>
                <input
                  name="state"
                  type="text"
                  autoComplete="address-level1"
                  required
                  className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Zip Code</label>
                <input
                  name="zip"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Country</label>
                <input
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  required
                  className="mt-2 w-full rounded-md border px-3 py-2 outline-none dark:border-white/20"
                />
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="w-full rounded-md bg-foreground px-4 py-2 text-background">Continue</button>
      </form>

      <div className="mt-8 space-y-4">
        <div className="rounded-2xl border bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black">
          <div className="text-sm font-semibold">Cancellation Policy</div>
          <p className="mt-2 text-sm text-foreground/70">
            {(() => {
              if (!startDate) return "Cancel for a full refund before the cutoff date. Partial refund applies after that date.";
              const start = new Date(startDate);
              if (Number.isNaN(start.getTime())) return "Cancel for a full refund before the cutoff date. Partial refund applies after that date.";
              const cutoff = new Date(start);
              cutoff.setDate(cutoff.getDate() - 7);
              const cutoffStr = cutoff.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
              return `Cancel for a full refund before ${cutoffStr}. Partial refund applies after that date.`;
            })()}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-4 shadow-sm dark:border-white/10 dark:bg-black">
          <div className="text-sm font-semibold">Ground Rules</div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground">
            <li>Follow the house rules</li>
            <li>Treat your Host’s home like your own</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
