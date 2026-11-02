export interface Experience {
  company: string;
  role: string;
  dates: string;
  description: string;
  location?: string;
}

export const experience: Experience[] = [
    {
    company: "AZ Energy Studio",
    role: "Full Stack Developer — Freelancer",
    dates: "June 2025 — Present",
    description:
      "Developing a BMS energy dashboard with frontend and backend integrations.",
    location: "Dubai, United Arab Emirates",
  },
  {
    company: "The Codx",
    role: "Full Stack Developer",
    dates: "Sep 2025 — June 2026",
    description:
      "Built React Native and Expo mobile apps alongside web products with React, NestJS, and PostgreSQL.",
    location: "Dubai, United Arab Emirates",
  },
  {
    company: "Engineering and Environmental Solutions",
    role: "Full Stack Developer",
    dates: "Sep 2024 — Sep 2025",
    description:
      "Worked across full-stack web projects and dashboard experiences.",
    location: "Aligarh,India",
  },
    {
    company: "Sofyrus Technologies",
    role: "Backend Developer",
    dates: "June 2024 — Sep 2024",
    description:
      "Worked on backend APIs, database operations and server-side functionality.",
    // location: "Aligarh,India",
  },
];
