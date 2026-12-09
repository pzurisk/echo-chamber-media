"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import styles from "./games.module.css";

// Wired the same way as src/sections/Contact.tsx: Web3Forms POST with the public key from SITE,
// a honeypot, a generate_lead event, status states, and a mailto fallback if the post fails.

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

function track(event: string, label: string) {
  if (typeof window === "undefined") return;
  const g = (window as GtagWindow).gtag;
  if (g) g("event", event, { event_category: "engagement", event_label: label, value: 1 });
}

const SOON_GAMES = ["Adventure", "Puzzle"] as const;
const LOOKS = ["8-bit classic", "16-bit deluxe"] as const;

export default function GamesForm() {
  const [form, setForm] = useState({
    names: "",
    email: "",
    look: "",
    crew: "",
    honey: "",
  });
  const [interests, setInterests] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function toggleInterest(game: string) {
    setInterests((prev) => (prev.includes(game) ? prev.filter((g) => g !== game) : [...prev, game]));
  }

  const interestText = interests.length ? interests.join(", ") : "None";
  const lines: string[] = [
    `Names: ${form.names}`,
    `Email: ${form.email}`,
    "Game: Golf",
    `Look: ${form.look || "Not sure yet"}`,
    `Interested in when ready: ${interestText}`,
    "",
    `Crew: ${form.crew || "(nothing added)"}`,
  ];
  const summary = lines.join("\n");
  const subject = `New custom game request from ${form.names}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.honey) return; // bots fill the hidden field
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject,
          from_name: form.names,
          email: form.email,
          Game: "Golf",
          Look: form.look || "Not sure yet",
          "Interested in when ready": interestText,
          Crew: form.crew,
          message: summary,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) throw new Error("bad response");
      track("generate_lead", "custom_game");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  // If the post fails, the visitor can send the same details from their own email app.
  const mailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;

  if (status === "sent") {
    return (
      <div className={styles.sent} role="status">
        <h3 className={styles.h3}>PLAYER 2 HAS JOINED.</h3>
        <p className={styles.p}>Got it. Billy will write back personally to get your photos, voice clips and questionnaire.</p>
        <p className={styles.p}>
          Need to talk now? Call or text <a href={SITE.phoneTel}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="games-names">YOUR NAMES</label>
          <input
            id="games-names"
            name="names"
            type="text"
            required
            autoComplete="name"
            value={form.names}
            onChange={onChange}
            className={styles.input}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="games-email">EMAIL</label>
          <input
            id="games-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={onChange}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.row}>
        <fieldset className={styles.field}>
          <legend className={styles.label}>YOUR GAME</legend>
          <p className={styles.p}>Golf. It is the first game and the one you get today.</p>
          <p className={styles.hint}>Want to hear when these are ready?</p>
          <div className={styles.choices}>
            {SOON_GAMES.map((g) => (
              <label key={g} className={styles.choice}>
                <input
                  type="checkbox"
                  name="interest"
                  value={g}
                  checked={interests.includes(g)}
                  onChange={() => toggleInterest(g)}
                />
                {g} (coming soon)
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className={styles.field}>
          <legend className={styles.label}>PICK YOUR LOOK</legend>
          <div className={styles.choices}>
            {LOOKS.map((l) => (
              <label key={l} className={styles.choice}>
                <input type="radio" name="look" value={l} checked={form.look === l} onChange={onChange} />
                {l}
              </label>
            ))}
          </div>
          <p className={styles.hint}>Not sure? Skip it and we will talk it through.</p>
        </fieldset>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="games-crew">YOUR CREW (OPTIONAL)</label>
        <textarea
          id="games-crew"
          name="crew"
          rows={4}
          value={form.crew}
          onChange={onChange}
          placeholder="Who is in the game? Dogs, kids, inside jokes, favorite places."
          className={`${styles.input} ${styles.textarea}`}
        />
      </div>

      {/* Honeypot, hidden from people */}
      <input
        type="text"
        name="honey"
        value={form.honey}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className={styles.honey}
      />

      <button type="submit" disabled={status === "sending"} className={styles.btn} style={{ alignSelf: "flex-start" }}>
        {status === "sending" ? "SENDING..." : "SEND IT"}
      </button>

      {status === "error" && (
        <div className={styles.error} role="alert">
          <p className={styles.errorTitle}>Sorry, that did not go through.</p>
          <a href={mailHref}>Send it from your email app instead</a>
          <p className={styles.p}>
            Or call or text <a href={SITE.phoneTel}>{SITE.phoneDisplay}</a>.
          </p>
        </div>
      )}
    </form>
  );
}
