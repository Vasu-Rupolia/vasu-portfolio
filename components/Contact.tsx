"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSending(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <p className="eyebrow">GET IN TOUCH</p>

          <h2 id="contact-title">
            Have an idea?
            <br />
            Let&apos;s build it.
          </h2>

          <p>
            Whether you have a project in mind, want to discuss an
            opportunity, or simply want to say hello — send me a
            message.
          </p>
        </div>

        <form
          className="contact-form reveal"
          onSubmit={handleSubmit}
        >
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                required
                disabled={sending}
              />
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                disabled={sending}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Tell me about your project..."
              required
              disabled={sending}
            />
          </div>

          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary submit-btn"
            disabled={sending}
          >
            {sending
              ? "Sending..."
              : submitted
                ? "Message received ✓"
                : "Send message"}

            {!sending && !submitted && <span>→</span>}
          </button>
        </form>
      </div>
    </section>
  );
}