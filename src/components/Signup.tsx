"use client";

import { FormEvent, useState } from "react";
import { BRAND } from "@/lib/media";

const STORAGE_KEY = "hunting-australia-season-alerts";

export function Signup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saved" | "invalid">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("invalid");
      return;
    }
    const existing = window.localStorage.getItem(STORAGE_KEY);
    const list = existing ? (JSON.parse(existing) as string[]) : [];
    if (!list.includes(value)) list.push(value);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    setStatus("saved");
  }

  return (
    <section className="signup" id="alerts">
      <div className="wrap signup-inner">
        <img src={BRAND.badge} alt="Hunting Australia field badge, contour mark on olive." width={140} height={140} />
        <div>
          <h2>Season alerts</h2>
          <p>
            A short note when a season opens, closes, or a public-land rule changes. Free. No club fee.
          </p>
        </div>
        <form onSubmit={onSubmit}>
          <label htmlFor="alert-email">Email address</label>
          <input
            id="alert-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setStatus("idle");
            }}
            placeholder="you@example.com"
          />
          <button className="btn btn-charcoal" type="submit">
            Keep me posted
          </button>
          {status === "saved" ? (
            <p className="fine" role="status">
              Saved on this device. Email delivery is not connected yet, so this does not subscribe you to a list.
            </p>
          ) : null}
          {status === "invalid" ? (
            <p className="fine" role="status">
              Enter a full email address.
            </p>
          ) : null}
          {status === "idle" ? (
            <p className="fine">We store the address in this browser only, until a mail list is connected.</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
