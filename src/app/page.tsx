import { AboutBackground, AboutForeground } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { HeroBackground, HeroForeground } from "@/components/HeroSection";
import { MenuSection } from "@/components/MenuSection";
import { Navbar } from "@/components/Navbar";
import { ScrollSheetPipeline } from "@/components/ScrollSheetPipeline";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#160B07]">
      <Navbar />
      <main className="relative flex-1">
        <div id="home" className="scroll-mt-0" aria-hidden="true" />
        <ScrollSheetPipeline
          heroBackground={<HeroBackground />}
          heroForeground={<HeroForeground />}
          aboutBackground={<AboutBackground />}
          aboutForeground={<AboutForeground />}
          menuSection={<MenuSection />}
          gallerySection={<GallerySection />}
          contactAndFooter={
            <>
              <ContactSection />
              <Footer />
            </>
          }
        />
      </main>
    </div>
  );
}
