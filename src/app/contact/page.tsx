
"use client";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  HandHeart,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";

const contactCategories = [
  {
    value: "General Enquiry",
    label: "General Enquiries",
    description: "Questions about AISVIP and its work.",
    icon: MessageCircle,
  },
  {
    value: "Programmes and Projects",
    label: "Programmes & Projects",
    description: "Questions about our programmes and activities.",
    icon: Users,
  },
  {
    value: "Donations and In-Kind Gifts",
    label: "Donations & Gifts",
    description: "Financial contributions, supplies and other gifts.",
    icon: HandHeart,
  },
  {
    value: "Partnerships and Collaboration",
    label: "Partnerships",
    description: "Institutional partnerships and collaboration opportunities.",
    icon: HeartHandshake,
  },
  {
    value: "Media and Communications",
    label: "Media & Communications",
    description: "Press enquiries, interviews and media requests.",
    icon: Newspaper,
  },
  {
    value: "Careers and Volunteering",
    label: "Careers & Volunteering",
    description: "Employment, internships and volunteering opportunities.",
    icon: BriefcaseBusiness,
  },
  {
    value: "Procurement and Tenders",
    label: "Procurement & Tenders",
    description: "Supplier enquiries, procurement and tender submissions.",
    icon: Building2,
  },
  {
    value: "Complaints, Feedback and Safeguarding",
    label: "Complaints & Feedback",
    description: "Feedback, concerns and safeguarding-related reports.",
    icon: ShieldCheck,
  },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
const [submissionStatus, setSubmissionStatus] = useState<
  "success" | "error" | null
>(null);

async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setIsSubmitting(true);
  setSubmissionStatus(null);

  const form = event.currentTarget;
  const formData = new FormData(form);

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/dredgeresources@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      }
    );

    const result = await response.json();

    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error("Submission failed");
    }

    form.reset();
    setSubmissionStatus("success");
  } catch (error) {
    console.error("Contact form submission error:", error);
    setSubmissionStatus("error");
  } finally {
    setIsSubmitting(false);
  }
}


  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#073f32] px-6 py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="mb-5 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-green-300">
              We are here to listen
            </span>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Let&apos;s start a conversation.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-green-50/85 md:text-lg">
              Whether you want to learn more about our work, support our
              programmes, explore a partnership or share feedback, we welcome
              your message.
            </p>

            <a
              href="#contact-form"
              className="mt-9 inline-flex items-center gap-3 rounded-md bg-white px-6 py-3.5 font-semibold text-[#073f32] transition hover:bg-green-100"
            >
              Contact AISVIP
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[50px] border-white/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full border-[50px] border-white/5"
        />
      </section>

      {/* Contact introduction */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Get in touch
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              How can we help you?
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Select the category that best describes your enquiry. This helps
              us direct your message to the appropriate team and respond more
              effectively.
            </p>
          </div>

          {/* Contact categories */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactCategories.map((category) => {
              const Icon = category.icon;

              return (
                <a
                  key={category.value}
                  href={`#contact-form`}
                  className="group rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-green-600 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 font-bold text-gray-900">
                    {category.label}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {category.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-700">
                    Send an enquiry
                    <ArrowRight
                      size={16}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact form and information */}
      <section
        id="contact-form"
        className="bg-gray-50 px-6 py-16 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact information */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-green-700">
              Contact information
            </span>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
              We would love to hear from you.
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Reach out to AISVIP through the contact form or use the
              information below to get in touch with our team.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <Mail size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a
                    href="mailto:info@aidinitiative.org"
                    className="mt-1 block text-gray-600 hover:text-green-700"
                  >
                    info@aidinitiative.org
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Our presence</h3>
                  <p className="mt-1 leading-7 text-gray-600">
                    Supporting vulnerable communities across Northeast Nigeria.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Accountability and feedback
                  </h3>
                  <p className="mt-1 leading-7 text-gray-600">
                    We value your feedback and take concerns seriously.
                    You can select the complaints and feedback category
                    when submitting the form.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-xl border border-green-100 bg-green-50 p-6">
              <h3 className="font-bold text-gray-900">
                Interested in supporting our work?
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Your contribution can help us reach vulnerable people and
                strengthen communities.
              </p>
              <a
                href="/donate"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-green-800 hover:text-green-600"
              >
                Make a donation <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">
            <h2 className="text-2xl font-bold text-gray-900">
              Send us a message
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Complete the form below and our team will get back to you.
              Fields marked with an asterisk are required.
            </p>

         <form
  onSubmit={handleSubmit}
  className="mt-8 space-y-6"
>
  <input
    type="hidden"
    name="_subject"
    value="New Contact Enquiry - AISVIP Website"
  />

  <input type="hidden" name="_template" value="table" />
  <input type="hidden" name="_captcha" value="true" />
              {/* FormSubmit configuration */}
              <input
                type="hidden"
                name="_subject"
                value="New Contact Enquiry - AISVIP Website"
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="true" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Full name *
                  </label>
                  <input
                    id="name"
                    name="Full Name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Email address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone"
                    name="Phone Number"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="organisation"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    name="Organisation"
                    type="text"
                    autoComplete="organization"
                    placeholder="Company or organisation (optional)"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Enquiry category *
                </label>
                <select
                  id="category"
                  name="Enquiry Category"
                  required
                  defaultValue=""
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-700 focus:ring-2 focus:ring-green-100"
                >
                  <option value="" disabled>
                    Select an enquiry category
                  </option>
                  {contactCategories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  name="Subject"
                  type="text"
                  required
                  placeholder="What is your message about?"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Your message *
                </label>
                <textarea
                  id="message"
                  name="Message"
                  required
                  rows={6}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-700 focus:ring-2 focus:ring-green-100"
                />
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                <input
                  type="checkbox"
                  name="Privacy Consent"
                  value="I agree to the processing of my information to respond to this enquiry."
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-green-700"
                />
                <span>
                  I agree that AISVIP may use the information I provide
                  to respond to my enquiry. Please see the{" "}
                  <a
                    href="/privacy-policy"
                    className="font-semibold text-green-700 underline"
                  >
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

  
  

    {/* Submission feedback */}
  {submissionStatus === "success" && (
    <div
      role="status"
      aria-live="polite"
      className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800"
    >
      <CheckCircle2 className="mt-0.5 shrink-0" size={22} />

      <div>
        <h3 className="font-semibold">
          Message sent successfully!
        </h3>
        <p className="mt-1 text-sm leading-6">
          Thank you for contacting AISVIP. Your message has
          been received, and our team will get back to you.
        </p>
      </div>
    </div>
  )}

  {submissionStatus === "error" && (
    <div
      role="alert"
      className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
    >
      We could not send your message. Please check your
      internet connection and try again.
    </div>
  )}

  <button
    type="submit"
    disabled={isSubmitting}
    className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-green-800 px-6 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
  >
    {isSubmitting ? (
      <>
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
        Sending Message...
      </>
    ) : (
      <>
        Send Message
        <ArrowRight size={18} />
      </>
    )}
  </button>


              <p className="text-center text-xs leading-5 text-gray-500">
                Your message will be submitted securely through our
                contact form service.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
