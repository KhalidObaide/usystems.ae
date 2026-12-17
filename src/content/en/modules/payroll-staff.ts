import type { ModuleContent } from "./types";

const payrollStaff: ModuleContent = {
  reviewed: true,
  meta: {
    title: "Payroll and WPS software for UAE companies",
    description:
      "Salaries with overtime, deductions and advances, the WPS file for your bank, gratuity and leave balances, and reminders before visas and Emirates IDs expire.",
  },
  whatsapp: "Hello, I want to run salaries and the WPS file without a spreadsheet. Please tell me more.",
  headline: "Salaries, WPS file and visa dates without the spreadsheet.",
  subline: "Payroll and staff runs the month's salaries and makes the [[wps]] file for your bank.",
  labels: { problem: "The problem today", how: "How it works", questions: "Questions about payroll and staff" },
  problems: [
    "The salary sheet is rebuilt every month.",
    "The WPS bank file is made by hand.",
    "A visa or licence expires and nobody notices.",
  ],
  steps: [
    { icon: "IdCard", title: "Keep each employee's record", text: "Salary, allowances, leave and documents, for every employee." },
    { icon: "Coins", title: "Run the month's payroll", text: "Overtime, deductions and advances are part of the run." },
    { icon: "Download", title: "Download the WPS file", text: "Download the WPS salary file for your bank." },
    { icon: "Scale", title: "Gratuity and leave, worked out", text: "The system calculates end-of-service [[gratuity]] and leave balance." },
    {
      icon: "Bell",
      title: "Reminders before things expire",
      text: "Get reminders before visas, Emirates IDs, the trade licence and vehicle registrations expire.",
    },
  ],
  whatYouSee: {
    title: "What you see",
    intro: "Your people, their pay, and the dates that matter.",
    items: ["Payslips", "Salary cost by month", "Documents expiring in 60 days", "Gratuity owed"],
  },
  worksWith: {
    title: "Works together with",
    items: [{ module: "accounts-vat", text: "Salaries post to the accounts when payroll runs, by department and month." }],
  },
  faq: [
    { q: "Does it make the WPS file?", a: "Yes. Download the WPS salary file for your bank after each payroll run." },
    { q: "Does it work out gratuity?", a: "Yes. End-of-service gratuity and leave balance are calculated for each employee." },
    {
      q: "Which documents does it remind me about?",
      a: "Visas, Emirates IDs, the trade licence and vehicle registrations, before they expire.",
    },
  ],
};

export default payrollStaff;
