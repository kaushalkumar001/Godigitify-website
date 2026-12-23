"use client";

import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, CheckCircle2, FileText, X, Loader2 } from "lucide-react";
import { saveInquiry } from "@/lib/godigitifyStore";

function ContactForm() {
  const searchParams = useSearchParams();
  const inquiryType = searchParams.get("inquiry") || "";
  const inquiryTitle = searchParams.get("title") || "";
  const industry = searchParams.get("industry") || "";

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState(industry);
  const [activeInquiry, setActiveInquiry] = useState<{ type: string; title: string } | null>(
    inquiryTitle ? { type: inquiryType || "Publication", title: inquiryTitle } : null
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: inquiryTitle
      ? `Hello Godigitify team,\n\nI would like to request the full copy of "${inquiryTitle}" and connect with your engineering team to discuss technical implementation.`
      : industry
        ? `Hello Godigitify team,\n\nWe work in ${industry} and would like to discuss a project.\n\n`
        : "",
    agreeComm: false,
    agreeConsent: false,
  });

  useEffect(() => {
    setActiveIndustry(industry);
  }, [industry]);

  useEffect(() => {
    if (inquiryTitle) {
      setActiveInquiry({ type: inquiryType || "Publication", title: inquiryTitle });
      setFormData((prev) => ({
        ...prev,
        message: `Hello Godigitify team,\n\nI would like to request the full copy of "${inquiryTitle}" and connect with your engineering team to discuss technical implementation.`,
      }));
    }
  }, [inquiryType, inquiryTitle]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await saveInquiry({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        message: formData.message,
        inquiryType: activeInquiry?.type || (activeIndustry ? "Industry Enquiry" : "General Enquiry"),
        inquiryTitle: activeInquiry?.title || activeIndustry || undefined,
        agreeComm: formData.agreeComm,
      });
    } catch (err) {
      console.error("Failed to save inquiry:", err);
    } finally {
      setIsSubmitting(false);
      setFormSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6F9] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Hero Banner in Brand Purple */}
        <div className="relative w-full rounded-2xl bg-[#47216B] py-12 sm:py-16 px-6 text-center text-white overflow-hidden shadow-sm mb-8 sm:mb-10">
          {/* Left Concentric Arcs */}
          <svg
            className="absolute left-0 top-0 bottom-0 h-full w-auto text-white/15 pointer-events-none -translate-x-1/4 sm:translate-x-0"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="0" cy="100" r="40" stroke="currentColor" strokeWidth="4" />
            <circle cx="0" cy="100" r="65" stroke="currentColor" strokeWidth="4" />
            <circle cx="0" cy="100" r="90" stroke="currentColor" strokeWidth="4" />
            <circle cx="0" cy="100" r="115" stroke="currentColor" strokeWidth="4" />
            <circle cx="0" cy="100" r="140" stroke="currentColor" strokeWidth="4" />
          </svg>

          {/* Right Concentric Arcs */}
          <svg
            className="absolute right-0 top-0 bottom-0 h-full w-auto text-white/15 pointer-events-none translate-x-1/4 sm:translate-x-0"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="200" cy="100" r="40" stroke="currentColor" strokeWidth="4" />
            <circle cx="200" cy="100" r="65" stroke="currentColor" strokeWidth="4" />
            <circle cx="200" cy="100" r="90" stroke="currentColor" strokeWidth="4" />
            <circle cx="200" cy="100" r="115" stroke="currentColor" strokeWidth="4" />
            <circle cx="200" cy="100" r="140" stroke="currentColor" strokeWidth="4" />
          </svg>

          {/* Banner Pill & Title */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="inline-block bg-white text-neutral-900 text-[11px] sm:text-xs font-bold uppercase tracking-wider px-5 py-1.5 rounded-full shadow-xs mb-3">
              WRITE TO US
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white">
              Get In Touch
            </h1>
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/70 shadow-xs">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
              Let&apos;s Talk!
            </h2>
            <p className="text-sm text-neutral-500 leading-relaxed mb-6">
              Get in touch with us using the enquiry form or contact details below.
            </p>

            {activeInquiry && (
              <div className="mb-6 p-4 rounded-xl bg-[#5B2D90]/5 border border-[#5B2D90]/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-[#5B2D90] text-white rounded">
                    {activeInquiry.type}
                  </span>
                  <div>
                    <p className="text-xs text-neutral-500 font-medium">Requesting Full Document / Advisory</p>
                    <p className="text-sm font-bold text-neutral-900">{activeInquiry.title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveInquiry(null);
                    setFormData((prev) => ({ ...prev, message: "" }));
                  }}
                  className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
                  title="Clear inquiry"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {formSubmitted ? (
              <div className="py-12 px-6 bg-[#47216B]/5 border border-[#47216B]/20 rounded-xl text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#47216B] mx-auto" />
                <h3 className="text-xl font-bold text-neutral-900">Thank You for Reaching Out!</h3>
                <p className="text-sm text-neutral-600 max-w-md mx-auto">
                  Your message has been sent successfully. Our team will review your inquiry and get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormSubmitted(false);
                    setActiveInquiry(null);
                    setActiveIndustry("");
                    setFormData({
                      firstName: "",
                      lastName: "",
                      email: "",
                      message: "",
                      agreeComm: false,
                      agreeConsent: false,
                    });
                  }}
                  className="mt-2 px-6 py-2.5 rounded-lg bg-[#47216B] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#3B1A59] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* First Name & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="Shasanko"
                      className="w-full bg-white border border-neutral-200 focus:border-[#47216B] focus:ring-1 focus:ring-[#47216B] text-neutral-900 placeholder:text-neutral-400 px-3.5 py-2.5 rounded-lg text-sm focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-neutral-800 block mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Das"
                      className="w-full bg-white border border-neutral-200 focus:border-[#47216B] focus:ring-1 focus:ring-[#47216B] text-neutral-900 placeholder:text-neutral-400 px-3.5 py-2.5 rounded-lg text-sm focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="uiuxshasankodas@gmail.com"
                    className="w-full bg-white border border-neutral-200 focus:border-[#47216B] focus:ring-1 focus:ring-[#47216B] text-neutral-900 placeholder:text-neutral-400 px-3.5 py-2.5 rounded-lg text-sm focus:outline-none transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-semibold text-neutral-800 block mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type something..."
                    className="w-full bg-white border border-neutral-200 focus:border-[#47216B] focus:ring-1 focus:ring-[#47216B] text-neutral-900 placeholder:text-neutral-400 px-3.5 py-2.5 rounded-lg text-sm focus:outline-none transition-all resize-none"
                  />
                </div>

                {/* Checkbox 1 */}
                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="agreeComm"
                    type="checkbox"
                    required
                    checked={formData.agreeComm}
                    onChange={(e) => setFormData({ ...formData, agreeComm: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-[#47216B] focus:ring-[#47216B] cursor-pointer"
                  />
                  <label htmlFor="agreeComm" className="text-xs text-neutral-700 select-none cursor-pointer leading-tight">
                    I agree to receive other communication messages.<span className="text-red-500 font-bold">*</span>
                  </label>
                </div>

                {/* Checkbox 2 */}
                <div className="flex items-start gap-2.5">
                  <input
                    id="agreeConsent"
                    type="checkbox"
                    required
                    checked={formData.agreeConsent}
                    onChange={(e) => setFormData({ ...formData, agreeConsent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-neutral-300 text-[#47216B] focus:ring-[#47216B] cursor-pointer"
                  />
                  <label htmlFor="agreeConsent" className="text-xs text-neutral-700 select-none cursor-pointer leading-tight">
                    I give my consent to Godigitify to store and process my enquiry.<span className="text-red-500 font-bold">*</span>
                  </label>
                </div>

                {/* Privacy Policy Note */}
                <p className="text-[11px] text-neutral-500 leading-relaxed pt-1">
                  Godigitify is committed to protecting and respecting your privacy according to our{" "}
                  <Link href="/privacy-notice" className="underline text-neutral-700 hover:text-[#47216B]">
                    Privacy Notice
                  </Link>
                  . From time to time we would like to contact you about our enterprise services.
                </p>

                {/* Submit Button in Brand Purple */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3 bg-[#47216B] hover:bg-[#3B1A59] disabled:opacity-70 text-white font-semibold text-sm rounded-lg transition-colors shadow-sm cursor-pointer mt-2 inline-flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <span>Send Message</span>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Graphic Card + Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Top Graphic Card with Smiling Guy & Concentric Waves */}
            <div className="relative w-full h-[280px] sm:h-[320px] rounded-2xl bg-[#EBE4F4] overflow-hidden border border-[#47216B]/20 shadow-xs flex items-end justify-center">
              {/* Background Circular Graphic */}
              <svg
                className="absolute inset-0 w-full h-full text-[#47216B]/30 pointer-events-none"
                viewBox="0 0 400 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="200" cy="150" r="60" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="200" cy="150" r="100" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="200" cy="150" r="140" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="200" cy="150" r="180" stroke="currentColor" strokeWidth="2.5" />
                <circle cx="200" cy="150" r="220" stroke="currentColor" strokeWidth="2.5" />
              </svg>

              {/* Character Photo */}
              <div className="relative z-10 w-full h-full flex items-end justify-center">
                <Image
                  src="/images/contact_support_man.jpg"
                  alt="Contact Customer Support"
                  width={500}
                  height={400}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* Bottom Info List */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-neutral-200/70 shadow-xs space-y-6">
              {/* Item 1: Quick Contact */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl border border-[#47216B]/25 bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">Quick Contact</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                    Email: <a href="mailto:team@Godigitify" className="hover:text-[#47216B]">team@Godigitify</a>
                  </p>
                </div>
              </div>

              {/* Item 2: Phone Number */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl border border-[#47216B]/25 bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">Phone Number</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">India +91 9341594849</p>
                </div>
              </div>

              {/* Item 3: Headquater */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl border border-[#47216B]/25 bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 stroke-[1.75]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">Headquater</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
                    Office 211, Second Floor, Orbit Signature Walk, VIP Road, Zirakpur, Chandigarh
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F4F6F9] pt-32 pb-20 px-4 text-center">
          <div className="max-w-md mx-auto p-8 bg-white rounded-2xl shadow-sm border border-neutral-200 animate-pulse">
            <div className="h-6 bg-neutral-200 rounded w-1/2 mx-auto mb-4" />
            <div className="h-4 bg-neutral-100 rounded w-3/4 mx-auto" />
          </div>
        </div>
      }
    >
      <ContactForm />
    </Suspense>
  );
}

