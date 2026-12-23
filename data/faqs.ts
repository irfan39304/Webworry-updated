export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "What do I get for $100?",
    answer:
      "A designed and built website of 3 to 5 pages, such as home, about, services and contact. It works on phones and computers, with buttons that let customers call or message you.",
  },
  {
    question: "Are the domain and hosting included?",
    answer:
      "No. Your domain (the web address) and hosting are separate costs that you pay directly, on top of the package price. We’ll tell you what you need before you buy anything.",
  },
  {
    question: "What do you need from me?",
    answer:
      "Your business name, what you sell, your contact details and any photos or logo you have. If you’re missing something, tell us and we’ll work out what to do.",
  },
  {
    question: "I already have a website. Can you change it?",
    answer:
      "Yes. We take on redesigns, new pages and repairs. Send us the link and what you’d like to change, and we’ll quote it.",
  },
  {
    question: "What if I need more than 25 pages?",
    answer:
      "We’ll prepare a custom quote. The same goes for larger stores and special features.",
  },
  {
    question: "Do you work with businesses outside the US?",
    answer:
      "Yes. Most of our work is aimed at businesses in the US, but we take on clients anywhere. We work online and over WhatsApp, so distance isn’t a problem.",
  },
];

export const pricingFaqs: Faq[] = [
  homeFaqs[1],
  {
    question: "What counts as a page?",
    answer:
      "Each separate address on your website, such as your home page, menu or contact page. One long page with several sections counts as one.",
  },
  {
    question: "What if I need 7 pages?",
    answer:
      "Tell us which pages you have in mind. We’ll suggest the package that suits them and confirm the price before anything starts.",
  },
  {
    question: "How much is a change to my existing website?",
    answer:
      "It depends on the change, so we quote it separately. Send us the link and a short note about what you’d like done.",
  },
  homeFaqs[4],
];
