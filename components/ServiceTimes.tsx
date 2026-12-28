import { services } from "@/content/site";
import { Icon } from "./Icon";

export function ServiceTimes() {
  return (
    <section className="times" aria-label="Service times">
      <div className="wrap times-row">
        {services.map((service) => (
          <p key={service.name}><span>{service.name}</span><strong>{service.time}</strong></p>
        ))}
        <div className="times-live">
          <Icon name="youtube" />
          <span>Our Sunday services are streamed live on YouTube</span>
        </div>
      </div>
    </section>
  );
}
