export type Project = {
  number: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  href: string;
};

export const projects: Project[] = [
  // {
  //   number: "01",
  //   title: "Quantora",
  //   type: "AI Trading Platform",
  //   description:
  //     "A full-stack trading platform built with microservices, real-time market data and AI-powered market intelligence.",
  //   tags: [
  //     "React",
  //     "Node.js",
  //     "TypeScript",
  //     "MySQL",
  //     "Microservices",
  //     "AI",
  //   ],
  //   href: "#",
  // },
  {
    number: "01",
    title: "VNK Lifestyle",
    type: "Point of Sale Sytem",
    description:
      "A full-stack POS system built with laravel, React JS, and MySQL.",
    tags: [
      "React",
      "Laravel",
      "TypeScript",
      "MySQL",
    ],
    href: "https://pos.vasurupolia.in",
  },
  {
    number: "02",
    title: "InvoiceCraft",
    type: "Invoicing and quotation management platform",
    description:
      "An invoice and quotation management application with multi-business support.",
    tags: [
      "React",
      "Laravel",
      "MySQL",
      "REST API",
    ],
    href: "https://invoicecraft.vasurupolia.in",
  },
];