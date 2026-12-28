"use client";
import { notify } from "@/lib/notify";

export function Newsletter() {
  return (
    <form
      className="newsletter"
      onSubmit={(event) => {
        event.preventDefault();
        notify("Sign-ups are switched on before launch. Nothing was sent.");
      }}
    >
      <h2>News from the church</h2>
      <label htmlFor="newsletter-email">Email address</label>
      <div className="field-row">
        <input id="newsletter-email" name="email" type="email" autoComplete="email" required />
        <button type="submit" className="button gold">Sign up</button>
      </div>
      <label className="consent" htmlFor="newsletter-consent">
        <input id="newsletter-consent" name="consent" type="checkbox" required />
        Yes, email me church news. I can unsubscribe at any time.
      </label>
    </form>
  );
}
