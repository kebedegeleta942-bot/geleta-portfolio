/**
 * Certifications & achievements: six selected certificates.
 *
 * - `image`: put the certificate PNG in  public/certificates/  with exactly the file name below.
 *   Until a file exists, the card shows a "certificate image coming" panel (nothing breaks).
 * - `proofUrl`: where the "View proof" button goes (Google Drive share link or the issuer's own page).
 *   Drive links must be shared as "Anyone with the link can view" or visitors will be asked to sign in.
 * - Descriptions say what each course covers. Edit them to match your own words.
 */
export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  description: string;
  image: string;
  proofUrl: string;
  color: string;
  watermark: { text: string; size: number };
}

export const certificates: Certificate[] = [
  {
    id: "android-developer-fundamentals",
    title: "Android Developer Fundamentals",
    issuer: "Udacity",
    description:
      "Foundations of Android app development: how an app is structured and how to build its user interface.",
    image: "/certificates/android-developer-fundamentals.png",
    proofUrl:
      "https://www.udacity.com/certificate/e/707a0ab2-3b12-11f0-ae13-87a49d808da9",
    color: "var(--c-sky)",
    watermark: { text: "Android", size: 76 },
  },
  {
    id: "data-analysis-fundamentals",
    title: "Data Analysis Fundamentals",
    issuer: "Udacity",
    description:
      "The core steps of working with data: cleaning it, exploring it and drawing clear conclusions from it.",
    image: "/certificates/data-analysis-fundamentals.png",
    proofUrl:
      "https://www.udacity.com/certificate/e/e197bcde-3bc2-11f0-a975-db82fbd8a701",
    color: "var(--c-cyan)",
    watermark: { text: "Data", size: 104 },
  },
  {
    id: "javascript",
    title: "JavaScript",
    issuer: "freeCodeCamp",
    description:
      "Core JavaScript concepts and problem solving, built up through hands-on coding challenges and projects.",
    image: "/certificates/javascript.png",
    proofUrl:
      "https://drive.google.com/file/d/1LQ1UR3F96814-7_k3vOW8kiSiYTHe-Rd/view?usp=drive_link",
    color: "var(--c-amber)",
    watermark: { text: "JS", size: 150 },
  },
  {
    id: "responsive-web-design",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    description:
      "Building web pages with HTML and CSS that adapt cleanly to any screen size.",
    image: "/certificates/responsive-web-design.png",
    proofUrl:
      "https://drive.google.com/file/d/1tHVgOtDnl4yJh5YaqzfzS1pcuMW7L7fb/view?usp=drive_link",
    color: "var(--c-violet)",
    watermark: { text: "Web", size: 120 },
  },
  {
    id: "elements-of-ai",
    title: "Elements of AI",
    issuer: "University of Helsinki",
    description:
      "An introduction to what artificial intelligence is, how it works, and what it means for society.",
    image: "/certificates/elements-of-ai.png",
    proofUrl:
      "https://drive.google.com/file/d/1tvGiymWABob_22ebkx5SgGPQBHXz7BZp/view?usp=drive_link",
    color: "var(--c-rose)",
    watermark: { text: "AI", size: 150 },
  },
  {
    id: "ai-fluency",
    title: "AI Fluency: Frameworks and Foundations",
    issuer: "Claude Academy",
    description:
      "Frameworks for working with AI effectively, responsibly and with good judgment.",
    image: "/certificates/ai-fluency.png",
    proofUrl:
      "https://drive.google.com/file/d/1Q97Yf9QtF6N2U2NctspitCk5lk_qfgtD/view?usp=drive_link",
    color: "var(--accent)",
    watermark: { text: "Fluent", size: 78 },
  },
];
