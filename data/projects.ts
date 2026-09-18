export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Quantora",
    type: "AI Trading Platform",
    description:
      "A full-stack trading platform built with microservices, real-time market data and AI-powered market intelligence.",
    tags: [
      "React",
      "Node.js",
      "TypeScript",
      "MySQL",
      "Microservices",
      "AI",
    ],
    href: "#",
  },
  {
    number: "02",
    title: "SkillBarter",
    type: "Skill Exchange Platform",
    description:
      "A platform where people can exchange skills, connect with others and learn through meaningful skill-for-skill connections.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API",
    ],
    href: "https://skillbarter.codevocab.com",
  },
];