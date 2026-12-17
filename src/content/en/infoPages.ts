/** Copy for /who-its-for, /switch, /support and /about. */
const infoPages = {
  reviewed: true,
  whoItsFor: {
    meta: {
      title: "Who it's for: foodstuff and FMCG distributors in the UAE",
      description:
        "For UAE importers and wholesale distributors with a warehouse, delivery vans and customers on credit. Also for building-materials and auto-parts traders.",
    },
    whatsapp: "Hello, I want to know if the system fits my trading company.",
    headline: "Built for UAE foodstuff and FMCG distributors",
    intro:
      "You import or buy in bulk, keep a warehouse, run delivery vans and sell on credit to groceries, restaurants and mini-markets. This system is made for you.",
    main: {
      title: "Your day, in the system",
      text: "From the container at the port to the salaries at month end, every step of a foodstuff distributor's work is in one place.",
    },
    others: {
      title: "Also for these traders",
      items: [
        {
          title: "Building-materials traders",
          same: "The same: stock in several yards, delivery trucks, customers on credit, post-dated cheques, VAT and e-invoicing.",
          specific: "For you: each contractor can have their own price list, by unit or by load.",
        },
        {
          title: "Auto-parts traders",
          same: "The same: imports with landed cost, stock in several branches, credit customers, cheques, VAT and e-invoicing.",
          specific: "For you: stock by warehouse and van shows exactly where each part number is.",
        },
      ],
    },
    notFor: {
      title: "Not for you if",
      text: "You issue fewer than 20 invoices a month, or you do not keep stock.",
    },
  },
  switch: {
    meta: {
      title: "Moving from Tally or Excel: what we move and how long it takes",
      description:
        "We move your items, customers, suppliers, opening balances, unpaid invoices and cheques in hand. Usually {migrationMin} to {migrationMax} working days, free.",
    },
    whatsapp: "Hello, I want to book a call about moving my data from Tally or Excel.",
    headline: "Moving from Tally or Excel",
    intro: "We move your data for you, free. Your team keeps working while we set up.",
    whatTitle: "What we move",
    what: ["Items, with units and prices", "Customers, with credit limits", "Suppliers", "Opening balances", "Unpaid invoices", "Cheques in hand"],
    stepsTitle: "Three steps",
    steps: [
      { title: "You send", text: "Send us your Tally backup or your Excel sheets. WhatsApp or email is fine." },
      { title: "We set up", text: "We load your data, set your prices and invoice layout, and create your users." },
      { title: "You check and start", text: "You check the balances with us, we train your team, and you start." },
    ],
    timeTitle: "How long it takes",
    time: "Usually {migrationMin} to {migrationMax} working days, depending on how much data you have.",
    accountantTitle: "What your accountant keeps doing",
    accountant:
      "Your accountant keeps reviewing the accounts and filing the VAT return. They can have their own user and see the books any day, without waiting for you to send files.",
    cta: "Book a call about moving",
  },
  support: {
    meta: {
      title: "Support: real people, 24 hours, 7 days, in your language",
      description: "Call, WhatsApp or email any time. Help with setup, training your staff and questions. On-site visits in Dubai, Sharjah and Ajman on request.",
    },
    whatsapp: "Hello, I need help with the system.",
    headline: "Real people, 24 hours, 7 days",
    intro: "Call, send a WhatsApp or write an email. A person answers, in your language, any hour of the day.",
    channelsTitle: "Reach us",
    helpTitle: "What help includes",
    help: [
      { title: "Setup", text: "We set up the system and move your data, free." },
      { title: "Training your staff", text: "We train your storekeepers, salesmen and accountant on the parts they use." },
      { title: "Questions any time", text: "Ask about anything in the system, day or night." },
    ],
    visitTitle: "Visits to your office",
    visit: "On request, we visit you in Dubai, Sharjah and Ajman.",
  },
  about: {
    meta: {
      title: "About usystems",
      description: "A business system made for UAE trading companies. Office in Dubai AI Campus, DIFC Innovation Hub.",
    },
    whatsapp: "Hello, I would like to know more about your company.",
    headline: "About us",
    paragraphs: [
      "usystems is a business system made for trading companies in the UAE: importers and wholesale distributors with a warehouse, vans and customers on credit. Our office is in Dubai AI Campus, DIFC Innovation Hub.",
      "Most business software, often called ERP (one system that runs the whole company), is built for factories or very large groups. A distributor needs different things: batch and expiry, van sales, post-dated cheques, VAT and e-invoicing, in Arabic and English, at a monthly price. So we built a system for exactly that.",
    ],
    contactTitle: "Find us",
  },
};

export default infoPages;
export type InfoPagesContent = typeof infoPages;
