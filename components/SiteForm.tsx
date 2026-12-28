"use client";
import { notify } from "@/lib/notify";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select" | "checkbox";
  options?: string[];
  optional?: boolean;
  autoComplete?: string;
};
type Props = { id: string; title: string; intro: string; fields: Field[]; button: string };

/** Every form on the site. Sending is connected before launch. */
export function SiteForm({ id, title, intro, fields, button }: Props) {
  return (
    <form
      id={id}
      className="site-form"
      onSubmit={(event) => {
        event.preventDefault();
        notify("This form is switched on before launch. Nothing was sent.");
      }}
    >
      <h2>{title}</h2>
      <p>{intro}</p>
      <div className="fields">{fields.map((field) => <Input key={field.name} formId={id} field={field} />)}</div>
      <button type="submit" className="button gold">{button}</button>
    </form>
  );
}

function Input({ formId, field }: { formId: string; field: Field }) {
  const { name, label, type = "text", options, optional, autoComplete } = field;
  const shared = { id: `${formId}-${name}`, name, required: !optional };
  if (type === "checkbox") {
    return (
      <label className="check wide" htmlFor={shared.id}>
        <input {...shared} type="checkbox" />{label}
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
