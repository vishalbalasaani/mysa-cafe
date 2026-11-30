export interface ContactChannel {
  label: string;
  displayValue: string;
  href: string;
  external?: boolean;
}

export interface ContactConfig {
  /**
   * Temporary demonstration contact details.
   * Replace with verified business phone, email, and social URL before launch.
   */
  phone: ContactChannel;
  email: ContactChannel;
  instagram: ContactChannel;
  /** Optional physical street address lines. Leave null until confirmed. */
  address: string[] | null;
  /** Optional opening hours lines. Leave null until confirmed. */
  openingHours: string[] | null;
}

export const CONTACT_CONFIG: ContactConfig = {
  phone: {
    label: "PHONE",
    displayValue: "040-7634 8291",
    href: "tel:04076348291",
  },
  email: {
    label: "EMAIL",
    displayValue: "hello@mysacafe.example",
    href: "mailto:hello@mysacafe.example",
  },
  instagram: {
    label: "INSTAGRAM",
    displayValue: "Follow Our Coffee Journey",
    href: "https://www.instagram.com/mysacafe_demo/",
    external: true,
  },
  address: null,
  openingHours: null,
};
