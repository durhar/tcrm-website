import { PageLink } from "@/components/PageLink";

export default function NotFound() {
  return (
    <section>
      <div className="wrap prose">
        <h1>We can’t find that page</h1>
        <p>It may have moved. You are still welcome here.</p>
        <p><PageLink className="button navy" href="/">Go to the home page</PageLink></p>
      </div>
    </section>
  );
}
