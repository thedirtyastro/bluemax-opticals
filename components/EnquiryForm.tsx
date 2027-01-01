"use client";

import { useState, type FormEvent } from "react";
import { business } from "@/lib/constants";
import { reasons } from "@/lib/content";

export function EnquiryForm() {
  const [error, setError] = useState("");
  const [link, setLink] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    if (!get("name") || get("phone").replace(/\D/g, "").length < 10)
      return setError("Add your name and a phone number with at least 10 digits.");
    setError("");
    const message = [
      `Hi ${business.name}, I have an enquiry.`,
      `Reason: ${get("reason")}`,
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      get("when") && `Preferred time: ${get("when")}`,
      get("message") && `Message: ${get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setLink(url);
  }

  if (link) {
    return (
      <div role="status" className="panel">
        <h3>Your message is ready in WhatsApp</h3>
        <p>Press send there and the store will reply.</p>
        <div className="actions">
          <a href={link} target="_blank" rel="noopener noreferrer" className="button">Open WhatsApp again</a>
          <button type="button" className="button button-quiet" onClick={() => setLink("")}>Change details</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="panel form">
      <fieldset className="wide">
        <legend>What do you need?</legend>
        <div className="chips">
          {reasons.map((reason, index) => (
            <label key={reason}><input type="radio" name="reason" value={reason} defaultChecked={index === 0} /><span>{reason}</span></label>
          ))}
        </div>
      </fieldset>
      <label className="field"><span>Name</span><input name="name" autoComplete="name" required /></label>
      <label className="field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel" required /></label>
      <label className="field wide"><span>When suits you? (optional)</span><input name="when" /></label>
      <label className="field wide"><span>Anything else? (optional)</span><textarea name="message" rows={3} /></label>
      {error && <p role="alert" className="form-error wide">{error}</p>}
      <button type="submit" className="button wide">Continue in WhatsApp</button>
    </form>
  );
}
