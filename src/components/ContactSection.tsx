import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CONTACT_CONFIG } from "@/data/contact";
import { CONTACT_CONTENT } from "@/data/site";

export function ContactSection() {
  const contactBlocks = [
    {
      key: "phone",
      icon: Phone,
      ...CONTACT_CONFIG.phone,
    },
    {
      key: "email",
      icon: Mail,
      ...CONTACT_CONFIG.email,
    },
    {
      key: "instagram",
      icon: Instagram,
      ...CONTACT_CONFIG.instagram,
    },
  ];

  const hasAddressOrHours =
    (CONTACT_CONFIG.address && CONTACT_CONFIG.address.length > 0) ||
    (CONTACT_CONFIG.openingHours && CONTACT_CONFIG.openingHours.length > 0);

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative z-10 bg-[#160B07]"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="border-t border-[rgba(232,213,195,0.18)] py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C58B62]">
                  {CONTACT_CONTENT.eyebrow}
                </p>

                <h2
                  id="contact-heading"
                  className="mt-4 sm:mt-5 text-[clamp(2rem,4.5vw,3.25rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F8F3ED]"
                >
                  {CONTACT_CONTENT.heading}
                </h2>

                <p className="mt-4 max-w-[36ch] text-[16px] sm:text-[17px] font-normal leading-[1.7] text-[#C5B4A5]">
                  {CONTACT_CONTENT.supportingText}
                </p>

                {hasAddressOrHours && (
                  <dl className="mt-10 divide-y divide-[rgba(232,213,195,0.18)] border-y border-[rgba(232,213,195,0.18)]">
                    {CONTACT_CONFIG.address &&
                      CONTACT_CONFIG.address.length > 0 && (
                        <div className="grid grid-cols-[100px_1fr] gap-4 py-4 text-[14px]">
                          <dt className="pt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5B4A5]">
                            Address
                          </dt>
                          <dd className="text-[#E8D5C3]">
                            {CONTACT_CONFIG.address.map((line) => (
                              <span key={line} className="block">
                                {line}
                              </span>
                            ))}
                          </dd>
                        </div>
                      )}

                    {CONTACT_CONFIG.openingHours &&
                      CONTACT_CONFIG.openingHours.length > 0 && (
                        <div className="grid grid-cols-[100px_1fr] gap-4 py-4 text-[14px]">
                          <dt className="pt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#C5B4A5]">
                            Hours
                          </dt>
                          <dd className="text-[#E8D5C3]">
                            {CONTACT_CONFIG.openingHours.map((line) => (
                              <span key={line} className="block">
                                {line}
                              </span>
                            ))}
                          </dd>
                        </div>
                      )}
                  </dl>
                )}
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:pt-2">
              <Reveal delay={0.08}>
                <div className="divide-y divide-[rgba(232,213,195,0.18)] border-y border-[rgba(232,213,195,0.18)]">
                  {contactBlocks.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.key}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-4 py-6 sm:py-7 transition-colors duration-200"
                      >
                        <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(232,213,195,0.18)] text-[#C58B62] transition-colors duration-200 group-hover:border-[#D6A17A] group-hover:text-[#D6A17A]">
                            <Icon
                              className="h-4 w-4"
                              strokeWidth={1.65}
                              aria-hidden="true"
                            />
                          </span>

                          <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#C5B4A5]">
                              {item.label}
                            </p>
                            <p className="mt-1.5 break-words text-[16px] sm:text-[18px] font-normal tracking-[-0.01em] text-[#F8F3ED] transition-colors duration-200 group-hover:text-[#D6A17A]">
                              {item.displayValue}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#C5B4A5] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6A17A]"
                          strokeWidth={1.65}
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
