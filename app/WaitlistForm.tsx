"use client";

import { useState } from "react";

type Result = {
  ok: boolean;
  duplicate?: boolean;
  position?: number;
  error?: string;
};

function ordinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
}

export function WaitlistForm({ band = false }: { band?: boolean }) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; ok: boolean } | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg({ text: "Saving your spot...", ok: true });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data: Result = await res.json();
      if (data.ok) {
        setMsg({
          text: data.duplicate
            ? `You're already on the list, ${ordinal(data.position ?? 1)} in line. We got you.`
            : `You're in! You're number ${data.position} on the list. We'll email you at launch.`,
          ok: true,
        });
        setEmail("");
      } else {
        setMsg({
          text: data.error ?? "Something went wrong, please try again.",
          ok: false,
        });
      }
    } catch {
      setMsg({ text: "Network error, please try again.", ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-7 max-w-[460px]">
      <form
        onSubmit={submit}
        className={`flex gap-2.5 max-md:flex-col ${band ? "mx-auto" : ""}`}
      >
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className={`min-w-0 flex-1 rounded-xl border-[1.5px] px-4 py-[15px] text-[15px] outline-none focus:border-momo-ink ${
            band
              ? "border-[#2a4436] bg-[#16332a] text-white placeholder:text-[#7e948a]"
              : "border-[#dcd8c8] bg-white"
          }`}
        />
        <button
          type="submit"
          disabled={busy}
          className={`rounded-xl px-6 py-[15px] text-[15px] font-bold whitespace-nowrap transition-opacity max-md:w-full hover:opacity-90 disabled:opacity-60 ${
            band
              ? "bg-momo-yellow text-momo-deep"
              : "bg-momo-deep text-white"
          }`}
        >
          {band ? "Get early access" : "Join the waitlist"}
        </button>
      </form>
      {msg && (
        <p
          className={`mt-2.5 min-h-5 text-sm font-semibold ${
            msg.ok
              ? band
                ? "text-[#6fe39a]"
                : "text-momo-green"
              : "text-[#c0392b]"
          }`}
        >
          {msg.text}
        </p>
      )}
    </div>
  );
}