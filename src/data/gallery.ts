export interface GalleryShowcaseSlide {
  id: string;
  mediaType: "video" | "image";
  src: string;
  eyebrow: string;
  title: string;
  description: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Full-page 4K looping gallery showcase for MYSA CAFÉ.
 */
export const GALLERY_SLIDES: readonly GalleryShowcaseSlide[] = [
  {
    id: "mysa-exterior-4k",
    mediaType: "video",
    src: "/videos/gallery-exterior-4k.mp4",
    eyebrow: "OUR SPACE",
    title: "Moments at MYSA.",
    description:
      "Walk in from our leafy patio for fresh coffee and a quiet pause.",
    alt: "MYSA CAFÉ architectural storefront and warm glowing interior viewed from the shaded patio",
    width: 3840,
    height: 2160,
  },
  {
    id: "mysa-interior-counter-4k",
    mediaType: "image",
    src: "/images/gallery/mysa-interior-1-4k.jpg",
    eyebrow: "THE COUNTER",
    title: "Fresh Coffee & Bakes.",
    description:
      "Warm bakes and fresh espresso ready at our walnut bar all day.",
    alt: "Warm dark walnut coffee counter, espresso machines, pastry cloches, and glowing pendant lights inside MYSA CAFÉ",
    width: 3840,
    height: 2160,
  },
  {
    id: "mysa-interior-lounge-4k",
    mediaType: "image",
    src: "/images/gallery/mysa-interior-2-4k.jpg",
    eyebrow: "COZY CORNERS",
    title: "Sit Back & Slow Down.",
    description:
      "Soft leather seating and warm tables made for unhurried talks.",
    alt: "Rich cognac leather armchairs around walnut tables illuminated by soft afternoon sunlight and pendant glow at MYSA CAFÉ",
    width: 3840,
    height: 2558,
  },
  {
    id: "mysa-interior-barfront-4k",
    mediaType: "image",
    src: "/images/gallery/mysa-interior-3-4k.jpg",
    eyebrow: "BEHIND THE BAR",
    title: "Warm Evening Glow.",
    description:
      "Every cup crafted with care under the warm lights of our coffee bar.",
    alt: "Front view of the fluted walnut espresso bar framed by backlit shelves and illuminated MYSA CAFÉ lettering",
    width: 3840,
    height: 2558,
  },
] as const;
