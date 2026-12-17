/** Copy for the form pages (/start, /demo, /contact) and the thank-you pages. */
const leadPages = {
  reviewed: true,
  start: {
    meta: {
      title: "Start {months} months free",
      description: "Tell us about your company. We set up the system for you for free and you use it free for {months} months. No card needed.",
    },
    headline: "Start {months} months free",
    intro: "Tell us a little about your company. We call you, set everything up and move your data, free.",
    reassure: ["Free setup, and we move your data for you", "No card needed to start", "We call you within {callbackTime}"],
    whatsapp: "Hello, I want to start the free trial for my company.",
  },
  demo: {
    meta: {
      title: "Book a demo",
      description: "See the system with your own kind of data: stock, vans, cheques, VAT and e-invoicing. In person in Dubai, Sharjah or Ajman, or online.",
    },
    headline: "See it working, with your kind of business",
    intro: "We show you the system on a call or at your office. Bring your questions about stock, vans, cheques and e-invoicing.",
    reassure: ["Free setup when you decide to start", "No card needed", "We call you within {callbackTime} to fix a time"],
    whatsapp: "Hello, I want to book a demo of the system.",
  },
  contact: {
    meta: {
      title: "Contact us",
      description: "Phone, WhatsApp and email, 24 hours a day, 7 days a week. Office in Dubai AI Campus, DIFC Innovation Hub.",
    },
    headline: "Talk to us",
    intro: "Call, send a WhatsApp or write to us. A person answers, 24 hours a day, 7 days a week.",
    formTitle: "Send us a message",
    mapLink: "Open in Google Maps",
    whatsapp: "Hello, I have a question about the system.",
  },
  contactBlock: {
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    address: "Office",
    hours: "24 hours, 7 days",
  },
  thankYou: {
    meta: { title: "Thank you", description: "We received your details." },
    headline: {
      trial: "Thank you. Your free trial is on its way.",
      demo: "Thank you. We will fix a time for your demo.",
      contact: "Thank you. We received your message.",
      readiness: "Thank you. Your checklist is on its way.",
    },
    next: "What happens next: we will call or WhatsApp you within {callbackTime}.",
    whatsappIntro: "Want to talk now? Send us a WhatsApp.",
    whatsappMessage: "Hello, I am {name} from {company}. I just filled in the form on your website.",
    whatsappMessageNoCompany: "Hello, I am {name}. I just filled in the form on your website.",
    whatsappMessageAnon: "Hello, I just filled in the form on your website.",
    home: "Back to the home page",
  },
};

export default leadPages;
export type LeadPagesContent = typeof leadPages;
