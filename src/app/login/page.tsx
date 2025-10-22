"use client";

import { useState } from "react";
import Link from "next/link";
import { QuoteCarousel } from "@/components/QuoteCarousel";
import { VideoBackground } from "@/components/VideoBackground";
import { motivationalQuotes } from "@/data/motivationalQuotes";
import { googleLogin, phoneLogin, initRecaptcha } from "@/lib/firebase";

export default function LoginPage() {
  const [phone, setPhone] = useState("+91");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    try {
      setLoading(true);
      await googleLogin();
      setStatus("Google login simulated. Redirecting to your freedom plan...");
      window.location.href = "/survey";
    } catch (error) {
      setStatus((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhone = async () => {
    try {
      setLoading(true);
      const verifier = initRecaptcha("recaptcha-container");
      const confirmation = await phoneLogin(phone, verifier);
      setStatus("OTP sent. Enter the code in the popup to continue.");
      console.log("OTP confirmation", confirmation);
      window.location.href = "/survey";
    } catch (error) {
      setStatus((error as Error).message ?? "Failed to send OTP. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <VideoBackground videoSrc="https://storage.googleapis.com/coverr-main/mp4/Skyline.mp4">
      <div className="glass-panel mx-auto max-w-3xl p-10">
        <div className="flex flex-col gap-8">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-white/50">Commit</p>
            <h1 className="mt-4 font-display text-3xl font-semibold md:text-4xl">
              Sign in &amp; confront your habit with ruthless honesty.
            </h1>
            <QuoteCarousel quotes={motivationalQuotes} />
          </div>

          <div className="space-y-4">
            <label className="text-sm uppercase tracking-widest text-white/50">
              Continue with phone (OTP)
            </label>
            <div className="flex flex-col gap-3 md:flex-row">
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="glass-panel flex-1 px-4 py-3 text-white/80 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-accent-orange"
                placeholder="Enter phone number"
              />
              <button
                className="cta-button"
                onClick={handlePhone}
                disabled={loading}
              >
                {loading ? "Processing" : "Send OTP"}
              </button>
            </div>
            <div id="recaptcha-container" />
          </div>

          <div className="relative flex items-center justify-center">
            <span className="h-px w-full bg-white/10" />
            <span className="absolute bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-white/40">
              or
            </span>
          </div>

          <button
            onClick={handleGoogle}
            disabled={loading}
            className="flex items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white/70 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue with Google
          </button>

          {status && <p className="text-center text-sm text-emerald-300">{status}</p>}

          <p className="text-center text-sm text-white/40">
            By signing in you accept the ruthless accountability and psychological provocations of
            Commit. <Link href="/" className="text-accent-orange">Return</Link>
          </p>
        </div>
      </div>
    </VideoBackground>
  );
}
