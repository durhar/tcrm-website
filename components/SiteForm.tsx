"use client";
import { useSend } from "@/lib/send";
import { FormStatus, SpamTrap } from "./FormStatus";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select" | "checkbox";
  options?: string[];
  optional?: boolean;
  autoComplete?: string;
};
type Props = { id: string; title: string; intro: string; fields: Field[]; button: string };

/** Every form on the site. Add new forms and fields to public/__forms.html too. */
export function SiteForm({ id, title, intro, fields, button }: Props) {
  const { state, onSubmit } = useSend(id);
  return (
    <form id={id} className="site-form" onSubmit={onSubmit}>
      <h2>{title}</h2>
      <p>{intro}</p>
      <div className="fields">{fields.map((field) => <Input key={field.name} formId={id} field={field} />)}</div>
      <SpamTrap />
      <button type="submit" className="button gold" aria-disabled={state === "sending"}>{state === "sending" ? "Sending" : button}</button>
      <FormStatus state={state} thanks="Thank you. We have received this and will be in touch if you asked for a reply." />
    </form>
  );
}

function Input({ formId, field }: { formId: string; field: Field }) {
  const { name, label, type = "text", options, optional, autoComplete } = field;
  const shared = { id: `${formId}-${name}`, name, required: !optional };
  if (type === "checkbox") {
    return (
      <label className="check wide" htmlFor={shared.id}>
        <input {...shared} type="checkbox" value="Yes" />{label}
      </label>
    );
  }
  return (
    <div className={type === "textarea" ? "wide" : undefined}>
      <label htmlFor={shared.id}>{label}{optional && <span> (optional)</span>}</label>
      {type === "textarea" ? (
        <textarea {...shared} rows={5} />
      ) : type === "select" ? (
        <select {...shared}>{options?.map((option) => <option key={option}>{option}</option>)}</select>
      ) : (
        <input {...shared} type={type} autoComplete={autoComplete} {...(type === "number" ? { min: 1, max: 50, defaultValue: 1 } : {})} />
      )}
    </div>
  );
}
