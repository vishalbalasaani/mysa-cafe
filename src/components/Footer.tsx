import { SmoothScrollLink } from "@/components/SmoothScrollLink";
import { NAV_ITEMS, SITE_BRAND } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 w-full bg-[#160B07]">
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 border-t border-[rgba(232,213,195,0.18)] py-10 sm:py-12 md:flex-row md:items-center md:justify-between">
          <SmoothScrollLink
            href="#home"
            className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#F8F3ED] transition-colors duration-200 hover:text-[#D6A17A]"
          >
            {SITE_BRAND}
          </SmoothScrollLink>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 sm:gap-8">
            {NAV_ITEMS.map((item) => (
              <SmoothScrollLink
                key={item.id}
                href={item.href}
                className="text-[13px] font-normal tracking-[0.04em] text-[#E8D5C3] transition-colors duration-200 hover:text-[#D6A17A]"
              >
                {item.label}
              </SmoothScrollLink>
            ))}
          </nav>

          <p className="text-[12px] tracking-[0.04em] text-[#C5B4A5]">
            &copy; {currentYear} {SITE_BRAND}
          </p>
        </div>
      </div>
    </footer>
  );
}
