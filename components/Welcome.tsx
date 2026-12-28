import { welcome } from "@/content/site";

export function Welcome() {
  return (
    <section className="welcome">
      <div className="wrap reveal">
        <h2>{welcome.lead}</h2>
        <p>{welcome.text}</p>
      </div>
    </section>
  );
}
