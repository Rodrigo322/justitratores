import Image from "next/image";
import type { Service } from "@/types/content";

type ServiceListProps = {
  services: Service[];
};

export function ServiceList({ services }: ServiceListProps) {
  return (
    <div className="space-y-6">
      {services.map((service) => (
        <article
          key={service.slug}
          className="grid gap-6 overflow-hidden rounded-3xl border border-white/10 bg-[#07152d] p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">{service.description}</p>
            <ul className="mt-6 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
              {service.bullets.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="relative min-h-60 overflow-hidden rounded-2xl">
            <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
        </article>
      ))}
    </div>
  );
}

