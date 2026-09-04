"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    console.log({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    });

    setSubmitted(true);
    form.reset();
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
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary submit-btn"
          >
            {submitted ? "Message received ✓" : "Send message"}

            {!submitted && <span>→</span>}
          </button>
        </form>
      </div>
    </section>
  );
}