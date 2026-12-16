export const siteConfig = {
  brandName: "Tizy Tech",
  whatsappNumber: "923046507258",
  whatsappDisplay: "+92 304 6507258",
  whatsappBaseUrl: "https://wa.me/923046507258",
  // TODO: Replace with official Tizy Tech email
  email: "info@tizytech.example.com",
  address: "Office No. 85, 2nd Floor, City Center, Kamoke, 52470, Pakistan",
  socials: {
    instagram: "https://www.instagram.com/tizytech",
    facebook: "https://www.facebook.com/profile.php?id=61597597612744",
    tiktok: "https://www.tiktok.com/@tizytech7",
    youtube: "https://www.youtube.com/@TizyTech",
    threads: "https://www.threads.com/@tizytech",
    whatsappChannel: "https://whatsapp.com/channel/0029VbE1aTH5PO0suWa0mX0q",
    // TODO: Add official links for these three
    reddit: "#reddit-placeholder",
    linkedin: "#linkedin-placeholder",
    x: "#x-placeholder",
  },
  markets: "Pakistan (National) • UAE (Emirates) • US, UK & Canada",
} as const;

export type SiteConfig = typeof siteConfig;
