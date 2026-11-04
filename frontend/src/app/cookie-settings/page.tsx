"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sliders,
  ShieldCheck,
  Check,
  RotateCcw,
  Save,
  ChevronRight,
  Info,
  Cookie,
  Lock,
  BarChart3,
  SlidersHorizontal,
  Target,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  functional: boolean;
  marketing: boolean;
  timestamp?: string;
  consentId?: string;
}

const STORAGE_KEY = "godigitify_cookie_preferences";

export default function CookieSettingsPage() {
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true, // Always locked to true
    analytics: true,
    functional: true,
    marketing: false,
  });

  const [savedPreferences, setSavedPreferences] = useState<CookiePreferences | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPreferences({
          essential: true,
          analytics: Boolean(parsed.analytics),
          functional: Boolean(parsed.functional),
          marketing: Boolean(parsed.marketing),
          timestamp: parsed.timestamp,
          consentId: parsed.consentId,
        });
        setSavedPreferences(parsed);
      } else {
        // Generate a initial consent ID if not set
        const defaultConsentId = "GDGTY-" + Math.random().toString(36).substring(2, 10).toUpperCase();
        const initial = {
          essential: true,
          analytics: true,
          functional: true,
          marketing: false,
          consentId: defaultConsentId,
          timestamp: new Date().toISOString(),
        };
        setPreferences(initial);
      }
    } catch {
      // Fallback
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleSave = () => {
    const consentId =
      preferences.consentId || "GDGTY-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const updated = {
      ...preferences,
      essential: true,
      timestamp: new Date().toISOString(),
      consentId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setPreferences(updated);
      setSavedPreferences(updated);
      triggerToast("Your cookie preferences have been successfully updated and recorded.");
    } catch {
      triggerToast("Preferences updated for current session.");
    }
  };

  const handleAcceptAll = () => {
    const consentId =
      preferences.consentId || "GDGTY-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const allEnabled: CookiePreferences = {
      essential: true,
      analytics: true,
      functional: true,
      marketing: true,
      timestamp: new Date().toISOString(),
      consentId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allEnabled));
      setPreferences(allEnabled);
      setSavedPreferences(allEnabled);
      triggerToast("All cookie categories accepted.");
    } catch {
      // ignore
    }
  };

  const handleRejectNonEssential = () => {
    const consentId =
      preferences.consentId || "GDGTY-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const essentialOnly: CookiePreferences = {
      essential: true,
      analytics: false,
      functional: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      consentId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(essentialOnly));
      setPreferences(essentialOnly);
      setSavedPreferences(essentialOnly);
      triggerToast("All non-essential cookies rejected. Strictly necessary cookies remain active.");
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      const consentId = "GDGTY-" + Math.random().toString(36).substring(2, 10).toUpperCase();
      const def = {
        essential: true,
        analytics: true,
        functional: true,
        marketing: false,
        consentId,
        timestamp: new Date().toISOString(),
      };
      setPreferences(def);
      setSavedPreferences(null);
      triggerToast("Cookie preferences reset to recommended defaults.");
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-[#FAFBFD] text-neutral-900 pt-28 sm:pt-32 pb-24 min-h-screen font-sans selection:bg-[#47216B]/15 selection:text-[#47216B]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-medium border border-neutral-700 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner / Breadcrumb & Header */}
      <div className="border-b border-neutral-200/80 bg-white shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-neutral-500 mb-4 font-medium">
            <Link href="/" className="hover:text-[#47216B] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-500">Legal &amp; Compliance</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#47216B] font-semibold">Cookie Settings</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#47216B]/10 text-[#47216B] px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
                <Sliders className="w-3.5 h-3.5" />
                Consent Management Dashboard
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-neutral-950 leading-tight">
                Cookie Preference Centre
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-2 max-w-3xl leading-relaxed">
                Take granular control of the cookies and tracking technologies active on your device. Manage category-specific
                consents or reject non-essential data collection in compliance with GDPR and global privacy standards.
              </p>
            </div>

            {/* Quick Actions Header */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={handleRejectNonEssential}
                className="bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 px-4 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={handleAcceptAll}
                className="bg-[#47216B] hover:bg-[#391a56] text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                Accept All Cookies
              </button>
            </div>
          </div>

          {/* Audit Verification Strip */}
          {isLoaded && preferences.consentId && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 pt-6 border-t border-neutral-100 text-xs text-neutral-500 font-mono">
              <span className="flex items-center gap-1.5 text-neutral-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 font-sans" />
                <strong>Consent ID:</strong> {preferences.consentId}
              </span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span>
                <strong>Last Recorded:</strong>{" "}
                {preferences.timestamp ? new Date(preferences.timestamp).toLocaleDateString() : "Active Session"}
              </span>
              <span className="hidden sm:inline text-neutral-300">•</span>
              <span className="text-emerald-700 font-sans font-semibold">
                Status: {savedPreferences ? "Customized & Verified" : "Default Policy Active"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Form Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        {/* Intro Notice */}
        <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#47216B]/10 text-[#47216B] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
            <strong className="text-neutral-900 block font-semibold text-sm">How your preferences work:</strong>
            <p>
              When you visit Godigitify.com, we store or retrieve information on your browser, mostly in the form of
              cookies. Because we respect your statutory right to privacy, you can choose not to allow some types of
              cookies. Click on the category headings below to learn more and change our default settings.
            </p>
          </div>
        </div>

        {/* Categories Stack */}
        <div className="space-y-4">
          {/* 1. Strictly Necessary */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4 text-[#47216B]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-900">Strictly Necessary Cookies</h3>
                  <span className="text-[11px] text-neutral-500 font-medium">Core Security, Sessions &amp; Integrity</span>
                </div>
              </div>

              {/* Locked Switch */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="bg-[#47216B]/10 text-[#47216B] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Always Active
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed pt-2">
              These cookies are essential for you to navigate around our web platform and utilize its features, such as
              accessing secure authenticated portals, balancing server load across cloud clusters, and preventing CSRF
              attacks. They cannot be turned off in our systems.
            </p>

            <div className="bg-neutral-50 rounded-xl p-3 text-[11px] text-neutral-500 font-mono flex flex-wrap gap-x-4 gap-y-1 border border-neutral-100">
              <span>Deployed cookies: __godigitify_session, __cf_bm, godigitify_cookie_consent</span>
            </div>
          </div>

          {/* 2. Performance & Analytics */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4 text-[#47216B]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-900">Performance &amp; Analytics Cookies</h3>
                  <span className="text-[11px] text-neutral-500 font-medium">Aggregated Latency, Traffic &amp; Diagnostics</span>
                </div>
              </div>

              {/* Interactive Toggle Switch */}
              <label className="relative inline-flex items-center cursor-pointer self-start sm:self-auto">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-12 h-6 bg-neutral-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#47216B]"></div>
              </label>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed pt-2">
              These cookies allow us to count visits and traffic sources so we can measure and improve the performance of
              our digital engineering platform. All telemetry is aggregated and anonymized. If you disable these cookies, we
              will not know when you visited our site or be able to measure our page responsiveness.
            </p>

            <div className="bg-neutral-50 rounded-xl p-3 text-[11px] text-neutral-500 font-mono flex flex-wrap gap-x-4 gap-y-1 border border-neutral-100">
              <span>Deployed cookies: _ga, _ga_GDGTY (IP Anonymization Enforced)</span>
            </div>
          </div>

          {/* 3. Functional */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4 text-[#47216B]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-900">Functional &amp; UI Cookies</h3>
                  <span className="text-[11px] text-neutral-500 font-medium">Theme, Language &amp; Code Preferences</span>
                </div>
              </div>

              {/* Toggle Switch */}
              <label className="relative inline-flex items-center cursor-pointer self-start sm:self-auto">
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-12 h-6 bg-neutral-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#47216B]"></div>
              </label>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed pt-2">
              These cookies enable the website to provide enhanced functionality and personalization, such as remembering
              your selected code block language tabs (TypeScript/Python/Go) or retaining expanded navigation menus across
              sessions.
            </p>

            <div className="bg-neutral-50 rounded-xl p-3 text-[11px] text-neutral-500 font-mono flex flex-wrap gap-x-4 gap-y-1 border border-neutral-100">
              <span>Deployed cookies: godigitify_theme_preference, godigitify_ui_lang</span>
            </div>
          </div>

          {/* 4. Targeting & Marketing */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-7 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-neutral-100 text-neutral-800 flex items-center justify-center shrink-0">
                  <Target className="w-4 h-4 text-[#47216B]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-neutral-900">Targeting &amp; Marketing Cookies</h3>
                  <span className="text-[11px] text-neutral-500 font-medium">B2B Enterprise Campaign Attribution</span>
                </div>
              </div>

              {/* Toggle Switch */}
              <label className="relative inline-flex items-center cursor-pointer self-start sm:self-auto">
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-12 h-6 bg-neutral-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#47216B]"></div>
              </label>
            </div>

            <p className="text-xs text-neutral-600 leading-relaxed pt-2">
              These cookies may be set through our site by verified corporate advertising partners (such as LinkedIn B2B
              Marketing Solutions). They do not store directly identifiable personal details, but uniquely identify your
              browser and internet device to evaluate campaign ROI.
            </p>

            <div className="bg-neutral-50 rounded-xl p-3 text-[11px] text-neutral-500 font-mono flex flex-wrap gap-x-4 gap-y-1 border border-neutral-100">
              <span>Deployed cookies: li_sugr, bcookie (Opt-In Required)</span>
            </div>
          </div>
        </div>

        {/* Global Save Bar */}
        <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Recommended Settings
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleSave}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#47216B] hover:bg-[#381a54] text-white font-bold text-xs px-8 py-3.5 rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Save My Preferences
            </button>
          </div>
        </div>

        {/* Bottom Link to Cookie Notice */}
        <div className="text-center pt-4">
          <Link
            href="/cookie-notice"
            className="text-xs text-[#47216B] hover:underline font-semibold inline-flex items-center gap-1"
          >
            Read the full Godigitify Cookie Notice &amp; Technical Inventory <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
