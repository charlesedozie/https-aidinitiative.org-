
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
  <form
    id="donation-form"
    onSubmit={handleSubmit}
    className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8"
  >
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 className="text-xl font-bold text-[#173c2c]">
          Make your donation
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Every contribution helps us make a difference.
        </p>
      </div>
      <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-800">
        <Heart size={14} />
        Secure giving
      </span>
    </div>

    {/* Three-column layout */}
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

      {/* COLUMN 1: Donation Details */}
      <div>
        <h4 className="mb-5 border-b border-gray-100 pb-3 text-base font-bold text-gray-900">
          01. Donation details
        </h4>

        {/* Frequency */}
        <label className="mb-3 block text-sm font-semibold text-gray-700">
          Donation frequency
        </label>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setFrequency("once")}
            className={`rounded-lg px-3 py-3 text-sm font-bold transition ${
              frequency === "once"
                ? "bg-white text-green-800 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Give Once
          </button>

          <button
            type="button"
            onClick={() => setFrequency("monthly")}
            className={`rounded-lg px-3 py-3 text-sm font-bold transition ${
              frequency === "monthly"
                ? "bg-white text-green-800 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Monthly
          </button>
        </div>

        {frequency === "monthly" && (
          <p className="mt-3 rounded-lg bg-green-50 p-3 text-xs leading-5 text-green-900">
            Monthly donations require an available Paystack subscription plan.
          </p>
        )}

        {/* Currency */}
        <label className="mb-3 mt-6 block text-sm font-semibold text-gray-700">
          Select currency
        </label>

        <div className="flex gap-2">
          {(["NGN", "USD"] as Currency[]).map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => changeCurrency(item)}
              className={`flex-1 rounded-lg border px-3 py-3 text-sm font-bold transition ${
                currency === item
                  ? "border-green-700 bg-green-800 text-white"
                  : "border-gray-200 text-gray-600 hover:border-green-700"
              }`}
            >
              {item === "NGN" ? "₦ NGN" : "$ USD"}
            </button>
          ))}
        </div>

        {/* Amount */}
        <label className="mb-3 mt-6 block text-sm font-semibold text-gray-700">
          Select donation amount
        </label>

        <div className="grid grid-cols-2 gap-2">
          {amounts[currency].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => selectAmount(value)}
              className={`rounded-lg border px-2 py-3 text-sm font-bold transition ${
                !isCustom && selectedAmount === value
                  ? "border-green-700 bg-green-50 text-green-900"
                  : "border-gray-200 text-gray-700 hover:border-green-400"
              }`}
            >
              {formatAmount(value, currency)}
            </button>
          ))}
        </div>

        <label
          htmlFor="custom-amount"
          className="mb-2 mt-4 block text-sm font-semibold text-gray-700"
        >
          Custom amount
        </label>

        <div className="flex items-center rounded-lg border border-gray-200 px-3">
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
            placeholder="Enter amount"
            className="w-full bg-transparent px-3 py-3 text-sm text-gray-900 outline-none"
          />
        </div>
      </div>

      {/* COLUMN 2: Programme */}
      <div>
        <h4 className="mb-5 border-b border-gray-100 pb-3 text-base font-bold text-gray-900">
          02. Programme selection
        </h4>

        <label
          htmlFor="donation-programme"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Where should your donation go?
        </label>

        <div className="relative">
          <select
            id="donation-programme"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-10 text-sm text-gray-800 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          >
            {programmes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            size={18}
          />
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Choose a specific programme or select where the need is greatest.
        </p>

        <div className="mt-8 rounded-xl bg-green-50 p-5">
          <div className="flex items-center gap-2 font-bold text-green-900">
            <Heart size={18} />
            Your generosity matters
          </div>
          <p className="mt-3 text-sm leading-6 text-green-800">
            Your contribution supports AISVIP&apos;s work with vulnerable
            people and communities.
          </p>
        </div>
      </div>

      {/* COLUMN 3: Donor Information */}
      <div>
        <h4 className="mb-5 border-b border-gray-100 pb-3 text-base font-bold text-gray-900">
          03. Your information
        </h4>

        <div className="space-y-4">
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
              className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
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
              className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div>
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
              className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>

          <div>
            <label htmlFor="donor-phone" className="mb-2 block text-sm font-semibold text-gray-700">
              Phone number
              <span className="ml-1 font-normal text-gray-400">(optional)</span>
            </label>
            <input
              id="donor-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
            />
          </div>
        </div>
      </div>
    </div>

    {/* Preferences and terms */}
    <div className="mt-8 grid gap-4 border-t border-gray-100 pt-6 md:grid-cols-2">
      <div className="space-y-4">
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
      </div>

      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-gray-600">
        <input
          type="checkbox"
          required
          checked={acceptedTerms}
          onChange={(e) => setAcceptedTerms(e.target.checked)}
          className="mt-1 size-4 accent-green-700"
        />
        <span>
          I agree to the{" "}
          <a href="/terms" className="font-semibold text-green-800 underline">
            donation terms
          </a>{" "}
          and{" "}
          <a href="/privacy" className="font-semibold text-green-800 underline">
            privacy policy
          </a>.
        </span>
      </label>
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
    <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-6 sm:flex-row">
      <p className="text-xs leading-6 text-gray-500">
        <ShieldCheck size={15} className="mr-1 inline text-green-700" />
        Secure payment processing through Paystack.
      </p>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-800 px-8 py-4 text-base font-bold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {loading ? (
          <>
            <span className="size-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Preparing Payment...
          </>
        ) : (
          <>
            Donate {formattedAmount}
            <ArrowRight size={20} />
          </>
        )}
      </button>
    </div>

    <p className="mt-3 text-center text-xs text-gray-400">
      You will be redirected to Paystack&apos;s secure payment page.
    </p>
  </form>
);

}
