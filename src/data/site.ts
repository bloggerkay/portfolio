export const SITE = {
  name: "Eric Owiredu Akumia Lartey",
  shortName: "Eric Lartey",
  role: "Full-Stack Developer",
  url: (import.meta.env.VITE_SITE_URL as string | undefined) ?? "https://eric-lartey-portfolio.vercel.app",
  location: "Kumasi, Ghana",
  email: "bloggerkayrico@gmail.com",
  phones: [
    { label: "+233 55 983 9309", href: "tel:+233559839309" },
    { label: "+233 20 308 7562", href: "tel:+233203087562" },
  ],
  github: "https://github.com/EricKirikou",
  linkedin: "https://www.linkedin.com/in/eric-lartey",
  /**
   * Contact form delivery. Defaults to FormSubmit's free AJAX endpoint for the address above.
   * Override with VITE_CONTACT_ENDPOINT (e.g. a Formspree or Web3Forms URL). If it is empty the
   * form disables itself and shows the email address instead of pretending to send.
   */
  contactEndpoint:
    (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? "https://formsubmit.co/ajax/bloggerkayrico@gmail.com",
} as const;

export const NAV = [
  { id: "work", label: "Work" },
  { id: "ventures", label: "Ventures" },
  { id: "craft", label: "Craft" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
