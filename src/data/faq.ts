// Questions and answers for the FAQ on the home page (Figma "FAQ", 20:1434).
// Plain text only, no links (website-buttons.md). The same list can later
// feed the FAQPage structured data (JSON-LD) for Google.

export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'What is an AI action?',
    answer:
      'Pro features like voice capture, voice notes, business card scans and AI-enriched imports use AI actions. Pro includes 100 per month, Unlimited has no fixed limit (fair use).',
  },
  {
    question: 'Do I need an account?',
    answer:
      'Not for the free app. Everything stays on your device. Pro and Unlimited need an account for sync, backup and the web dashboard.',
  },
  {
    question: 'Which devices does Diktafon run on?',
    answer: 'Android and iPhone. With Pro or Unlimited you also get the web dashboard for your desktop browser.',
  },
  {
    question: 'Can Diktafon replace my sales CRM?',
    answer:
      'Not if you need deal stages, forecasts or a shared sales pipeline. Diktafon is about the people behind the deals: who they are, what you talked about and when to get in touch. However, it works well next to a sales CRM, for everything the CRM forgets.',
  },
  {
    question: 'Is there a free trial?',
    answer: 'Yes. Pro comes with a 7-day free trial.',
  },
  {
    question: 'Where is my data stored?',
    answer:
      'On the free plan, only on your device. With Pro and Unlimited, your contacts and notes are synced to Google Firebase in Zurich, Switzerland.',
  },
  {
    question: 'What happens if I cancel?',
    answer: 'Your data stays readable in the cloud. You can edit it again as soon as you subscribe again.',
  },
  {
    question: 'How do I delete my account?',
    answer:
      'In the app settings or in the web app under Settings. Your account and all associated data are deleted.',
  },
];
