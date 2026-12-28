import { hero, youtube } from "@/content/site";
import { DawnScene } from "./DawnScene";

export function Hero() {
  return (
    <section className="hero">
      {/* Swap DawnScene for the church's own video or photo when it is ready. */}
      <DawnScene />
      <div className="wrap hero-text">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>
        <div className="actions">
          <a className="button gold" href="#visit">Plan Your Visit</a>
          <a className="button outline" href={youtube.live} target="_blank" rel="noopener">Watch Live on YouTube</a>
        </div>
      </div>
      <p className="scene-note">Placeholder artwork for your video or photo</p>
    </section>
  );
}
