import { hero, youtube } from "@/content/site";
import { PageLink } from "./PageLink";
import { Scene } from "./Scene";

export function Hero() {
  return (
    <section className="hero">
      {/* Swap Scene for the church's own video or photo when it is ready. */}
      <Scene id="home" subject="church" />
      <div className="wrap hero-text">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        <div className="actions">
          <PageLink className="button gold" href="/sunday-service#plan">Plan Your Visit</PageLink>
          <a className="button outline" href={youtube.live} target="_blank" rel="noopener">Watch Live on YouTube</a>
        </div>
      </div>
      <p className="scene-note">Placeholder artwork for your video or photo</p>
    </section>
  );
}
