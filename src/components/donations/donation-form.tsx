
"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Globe2,
  RefreshCw,
} from "lucide-react";

type Currency = "NGN" | "USD";
type Frequency = "once" | "monthly";

const programmes = [
  { value: "general", label: "Where it is needed most" },
  { value: "humanitarian-response", label: "Humanitarian Response" },
  { value: "protection-gbv", label: "Protection and GBV" },
  { value: "food-security-livelihoods", label: "Food Security and Livelihoods" },
  { value: "wash", label: "Water, Sanitation and Hygiene" },
  { value: "education-tvet-skills", label: "Education, TVET and Skills Development" },
  { value: "agriculture-climate-resilience", label: "Agriculture and Climate Resilience" },
  { value: "disability-inclusion", label: "Disability Inclusion" },
  { value: "peacebuilding-community-development", label: "Peacebuilding and Community Development" },
];

const amounts: Record<Currency, number[]> = {
  NGN: [5000, 10000, 25000, 50000, 100000, 250000],
  USD: [10, 25, 50, 100, 250, 500],
};

const currencyInfo = {
  NGN: { symbol: "₦", locale: "en-NG" },
  USD: { symbol: "$", locale: "en-US" },
};

function formatAmount(amount: number, currency: Currency) {
  return new Intl.NumberFormat(currencyInfo[currency].locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function DonationForm() {
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [selectedAmount, setSelectedAmount] = useState<number>(10000);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [programme, setProgramme] = useState("general");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [anonymous, setAnonymous] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const amount = isCustom
    ? Number(customAmount)
    : selectedAmount;

  const formattedAmount = useMemo(
    () => formatAmount(amount || 0, currency),
    [amount, currency]
  );

  const minimumAmount = currency === "NGN" ? 100 : 2;

  function changeCurrency(next: Currency) {
    setCurrency(next);
    setSelectedAmount(next === "NGN" ? 10000 : 25);
    setCustomAmount("");
    setIsCustom(false);
    setError("");
  }

  function selectAmount(value: number) {
    setSelectedAmount(value);
    setIsCustom(false);
    setCustomAmount("");
  }

  function handleCustomAmount(value: string) {
    setCustomAmount(value);
    setIsCustom(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!amount || !Number.isFinite(amount) || amount < minimumAmount) {
      setError(
        `Please enter a valid donation of at least ${formatAmount(minimumAmount, currency)}.`
      );
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the donation terms before continuing.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/donations/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency,
          frequency,
          programme,
          donor: {
            firstName,
            lastName,
            email,
            phone,
            anonymous,
          },
          newsletter,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.authorization_url) {
        throw new Error(
          result.message || "Unable to initialize your donation. Please try again."
        );
      }

      window.location.assign(result.authorization_url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setLoading(false);
    }
  }

  return (
    <section id="donation-form" className="bg-[#f7f9f5] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-green-800">
            <Heart size={14} />
            Make a Difference
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#173c2c] sm:text-4xl lg:text-5xl">
            Your generosity can change lives.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Every contribution brings us closer to a world where vulnerable
            people have access to dignity, opportunity and a better future.
            Stand with us. Give hope. Create lasting change.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">

          {/* Donation Form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10"
          >

            {/* Frequency */}
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-gray-900">
                  Choose how you want to give
                </h3>
                <span className="text-xs font-medium text-gray-400">
                  STEP 01
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-100 p-1.5">
                <button
                  type="button"
                  onClick={() => setFrequency("once")}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-bold transition ${
                    frequency === "once"
                      ? "bg-white text-green-800 shadow-sm"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <Heart size={17} />
                  Give Once
                </button>

                <button
                  type="button"
                  onClick={() => setFrequency("monthly")}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-bold transition ${
                    frequency === "monthly"
                      ? "bg-white text-green-800 shadow-sm"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <RefreshCw size={17} />
                  Monthly
                </button>
              </div>

              {frequency === "monthly" && (
                <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm leading-6 text-green-900">
                  Become a monthly supporter and help sustain our work
                  throughout the year. Recurring donations require an
                  available Paystack subscription plan.
                </p>
              )}
            </div>

            {/* Amount */}
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-gray-900">
                  Select your donation amount
                </h3>
                <span className="text-xs font-medium text-gray-400">
                  STEP 02
                </span>
              </div>

              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="mr-2 text-sm font-medium text-gray-500">
                  Currency:
                </span>

                {(["NGN", "USD"] as Currency[]).map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => changeCurrency(item)}
                    className={`rounded-full border px-4 py-2 text-sm font-bold transition ${
                      currency === item
                        ? "border-green-700 bg-green-800 text-white"
                        : "border-gray-200 bg-white text-gray-600 hover:border-green-700"
                    }`}
                  >
                    {item === "NGN" ? "₦ NGN" : "$ USD"}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {amounts[currency].map((value) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => selectAmount(value)}
                    className={`relative rounded-xl border-2 px-3 py-5 text-center transition ${
                      !isCustom && selectedAmount === value
                        ? "border-green-700 bg-green-50 text-green-900"
                        : "border-gray-200 bg-white text-gray-700 hover:border-green-400"
                    }`}
                  >
                    {!isCustom && selectedAmount === value && (
                      <span className="absolute right-2 top-2 text-green-700">
                        <Check size={15} />
                      </span>
                    )}

                    <span className="block text-lg font-extrabold sm:text-xl">
                      {formatAmount(value, currency)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="custom-amount"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Or enter a custom amount
                </label>

                <div
                  className={`flex items-center rounded-xl border-2 px-4 transition ${
                    isCustom
                      ? "border-green-700 bg-green-50"
                      : "border-gray-200"
                  }`}
                >
                  <span className="font-bold text-gray-500">
                    {currencyInfo[currency].symbol}
                  </span>
                  <input
                    id="custom-amount"
                    type="number"
                    min={minimumAmount}
                    step="1"
                    value={customAmount}
                    onChange={(e) => handleCustomAmount(e.target.value)}
                    placeholder="Enter your preferred amount"
                    className="w-full bg-transparent px-3 py-4 text-base font-semibold text-gray-900 outline-none placeholder:font-normal placeholder:text-gray-400"
                  />
                </div>
              </div>
            </div>

            {/* Programme */}
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  Where should your donation go?
                </h3>
                <span className="text-xs font-medium text-gray-400">
                  STEP 03
                </span>
              </div>

              <p className="mb-4 text-sm leading-6 text-gray-500">
                Direct your contribution towards a programme you care about,
                or let us use it where the need is greatest.
              </p>

              <div className="relative">
                <select
                  value={programme}
                  onChange={(e) => setProgramme(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-4 pr-12 text-sm font-medium text-gray-800 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                >
                  {programmes.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  size={19}
                />
              </div>
            </div>

            {/* Donor information */}
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">
                  Your information
                </h3>
                <span className="text-xs font-medium text-gray-400">
                  STEP 04
                </span>
              </div>

              <p className="mb-5 text-sm leading-6 text-gray-500">
                Provide your details so we can acknowledge your contribution
                and send your donation receipt.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="mb-2 block text-sm font-semibold text-gray-700">
                    First name *
                  </label>
                  <input
                    id="first-name"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label htmlFor="last-name" className="mb-2 block text-sm font-semibold text-gray-700">
                    Last name *
                  </label>
                  <input
                    id="last-name"
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="donor-email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Email address *
                  </label>
                  <input
                    id="donor-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="donor-phone" className="mb-2 block text-sm font-semibold text-gray-700">
                    Phone number <span className="font-normal text-gray-400">(optional)</span>
                  </label>
                  <input
                    id="donor-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Your phone number"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-gray-600">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="mt-1 size-4 accent-green-700"
                  />
                  Keep my name anonymous in public donor acknowledgements.
                </label>

                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-gray-600">
                  <input
                    type="checkbox"
                    checked={newsletter}
                    onChange={(e) => setNewsletter(e.target.checked)}
                    className="mt-1 size-4 accent-green-700"
                  />
                  Send me updates about AISVIP programmes, campaigns and impact.
                </label>

                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-gray-600">
                  <input
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 size-4 accent-green-700"
                  />
                  I agree to the{" "}
                  <a href="/terms" className="font-semibold text-green-800 underline">
                    donation terms
                  </a>
                  {" "}and{" "}
                  <a href="/privacy" className="font-semibold text-green-800 underline">
                    privacy policy
                  </a>.
                </label>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 px-6 py-5 text-base font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Preparing Secure Payment...
                </>
              ) : (
                <>
                  Donate {formattedAmount}
                  <ArrowRight size={20} />
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs leading-6 text-gray-500">
              You will be redirected to Paystack secure payment page to
              complete your contribution.
            </p>

          </form>

          {/* Donation Summary */}
          <aside className="space-y-5 lg:sticky lg:top-24">

            <div className="overflow-hidden rounded-2xl bg-[#173c2c] text-white shadow-lg">
              <div className="p-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-green-100">
                  <Sparkles size={14} />
                  Your Giving Summary
                </span>

                <p className="mt-8 text-sm text-green-100">
                  Your contribution
                </p>

                <p className="mt-2 break-words text-4xl font-extrabold tracking-tight">
                  {formattedAmount}
                </p>

                <p className="mt-2 text-sm text-green-100">
                  {frequency === "monthly"
                    ? "Every month"
                    : "One-time donation"}
                </p>

                <div className="my-7 border-t border-white/15" />

                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-green-200">
                      Supporting
                    </p>
                    <p className="mt-1 font-semibold">
                      {programmes.find((item) => item.value === programme)?.label}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-green-200">
                      Payment frequency
                    </p>
                    <p className="mt-1 font-semibold">
                      {frequency === "monthly" ? "Monthly" : "One-time"}
                    </p>
                  </div>
                </div>

                <div className="mt-8 rounded-xl bg-white/10 p-5">
                  <div className="flex items-center gap-2 text-green-200">
                    <Heart size={18} />
                    <span className="text-sm font-bold">
                      Your kindness matters
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/85">
                    Every gift helps AISVIP advance its mission and reach
                    people and communities in need.
                  </p>
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-full bg-green-100 text-green-800">
                  <ShieldCheck size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">
                    Secure giving
                  </h3>
                  <p className="text-xs text-gray-500">
                    Your payment is protected.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-4 text-sm text-gray-600">
                <p className="flex items-start gap-3">
                  <LockKeyhole size={17} className="mt-0.5 shrink-0 text-green-700" />
                  Secure payment processing through Paystack.
                </p>
                <p className="flex items-start gap-3">
                  <ShieldCheck size={17} className="mt-0.5 shrink-0 text-green-700" />
                  Your card information is handled by the payment provider.
                </p>
                <p className="flex items-start gap-3">
                  <Globe2 size={17} className="mt-0.5 shrink-0 text-green-700" />
                  Give from Nigeria or internationally using supported cards.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50 p-6">
              <h3 className="font-bold text-green-900">
                Have questions about donating?
              </h3>
              <p className="mt-2 text-sm leading-7 text-green-800">
                Our team is available to assist with donation enquiries,
                partnerships and other ways to support our work.
              </p>
              <a
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-green-900 hover:underline"
              >
                Contact our team <ArrowRight size={16} />
              </a>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}
