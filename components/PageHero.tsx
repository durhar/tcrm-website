import type { ReactNode } from "react";
import { DawnScene } from "./DawnScene";

type Props = { id: string; title: string; text: string; children?: ReactNode };

/** The banner at the top of every page except Home. */
export function PageHero({ id, title, text, children }: Props) {
  return (
    <section className="hero page-hero">
      <DawnScene id={id} />
      <div className="wrap hero-text">
        <h1>{title}</h1>
        <p>{text}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}
