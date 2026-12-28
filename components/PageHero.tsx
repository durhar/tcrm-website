import type { ReactNode } from "react";
import { Scene, type Subject } from "./Scene";

type Props = { id: string; subject: Subject; title: string; text: string; children?: ReactNode };

/** The banner at the top of every page except Home. */
export function PageHero({ id, subject, title, text, children }: Props) {
  return (
    <section className="hero page-hero">
      <Scene id={id} subject={subject} />
      <div className="wrap hero-text">
        <h1>{title}</h1>
        <p>{text}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}
