import { church, map, services } from "@/content/site";
import { Embed } from "./Embed";

export function Location() {
  return (
    <section className="location" id="visit">
      <div className="wrap location-row">
        <div>
          <h2>Join us this Sunday</h2>
          <address>{church.street}<br />{church.city}</address>
          <dl>
            {services.map((service) => (
              <div key={service.name}><dt>{service.name}</dt><dd>{service.time}</dd></div>
            ))}
          </dl>
          <a className="button gold" href={map.directions} target="_blank" rel="noopener">Get directions</a>
        </div>
        <Embed kind="map" title={`Map to ${church.street}, Oshawa`} src={map.embed} link={map.directions} />
      </div>
    </section>
  );
}
