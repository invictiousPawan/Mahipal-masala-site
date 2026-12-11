import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";
import { brand } from "@/data/brand";

export default function Contact() {
  const rows = [
    { icon: Phone, label: "Call", value: brand.phone, href: `tel:${brand.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
    { icon: MapPin, label: "Visit", value: brand.address },
  ];
  return (
    <section id="contact" className="relative bg-chili px-5 py-24 text-cream md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 className="font-display text-5xl font-bold leading-[1.02] sm:text-7xl">Let&apos;s bring {brand.name} to your kitchen.</h2>
          <p className="mt-6 max-w-md text-lg text-cream/85">Questions, wholesale or where to buy? Get in touch with us.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
          <ul className="space-y-7">
            {rows.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-4">
                <Icon aria-hidden size={22} className="mt-1 shrink-0 text-turmeric" />
                <div>
                  <p className="text-sm text-cream/70">{label}</p>
                  {href ? (
                    <a href={href} className="text-xl underline-offset-8 hover:underline">{value}</a>
                  ) : (
                    <p className="text-xl">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
