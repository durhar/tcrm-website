"use client";
import { useSend } from "@/lib/send";
import { FormStatus, SpamTrap } from "./FormStatus";

export function Newsletter() {
  const { state, onSubmit } = useSend("newsletter");
  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <h2>News from the church</h2>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="field-row">
        <input id="newsletter-email" name="email" type="email" autoComplete="email" required />
        <button type="submit" className="button gold">Sign up</button>
      </div>
      <label className="consent" htmlFor="newsletter-consent">
        <input id="newsletter-consent" name="consent" type="checkbox" value="Yes" required />
        Yes, email me church news. I can unsubscribe at any time.
      </label>
      <SpamTrap />
      <FormStatus state={state} thanks="Thank you. You are on the list for church news." />
    </form>
  );
}
