import { contact } from "@/content/site";
import type { SendState } from "@/lib/send";

/** Says whether a form was sent. Read aloud by screen readers. */
export function FormStatus({ state, thanks }: { state: SendState; thanks: string }) {
  return (
    <p className="form-status" role="status" data-state={state}>
      {state === "sent" && thanks}
      {state === "failed" && (
        <>Sorry, this was not sent. Please try again, or email <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>
      )}
    </p>
  );
}

/** A field people cannot see. Only automated spam fills it in, and Netlify then rejects the form. */
export function SpamTrap() {
  return (
    <div hidden>
      <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
