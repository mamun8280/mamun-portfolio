export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
  stack: string[];
  features: string[];
  challenge: string;
  improvements: string[];
};

export const projects: Project[] = [
  {
    slug: "kindnest",
    number: "01",
    name: "KindNest",
    category: "Community platform",
    shortDescription: "A community-driven platform for discovering, creating, and joining social development events.",
    description: "KindNest brings people together around meaningful community work. Visitors can explore upcoming initiatives, while authenticated members can create events, join activities, and manage the events they organize.",
    image: "/projects/kindnest.svg",
    liveUrl: "https://kindnest-one.vercel.app/",
    githubUrl: "https://github.com/mamun8280/kindnest",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Better Auth", "JWT"],
    features: [
      "Secure registration and login, including Google and GitHub sign-in.",
      "Create, edit, delete, and manage community events.",
      "Explore upcoming events and view event details.",
      "Join activities and manage or leave joined events."
    ],
    challenge: "Preparing the application for production deployment, resolving build and configuration issues, and checking that the live version worked as expected.",
    improvements: [
      "Add event search and more advanced filters.",
      "Introduce notifications for event updates and participation.",
      "Provide organizers with participation insights and simple analytics."
    ]
  },
  {
    slug: "bazar-dor",
    number: "02",
    name: "Bazar Dor",
    category: "Price information platform",
    shortDescription: "A market-price platform for checking the prices of everyday essentials and comparing price movements.",
    description: "Bazar Dor presents prices for everyday essentials across product categories such as rice, lentils, oil, vegetables, fish, meat, dairy, and spices. It helps visitors review listed prices and spot upward or downward changes.",
    image: "/projects/bazar-dor.svg",
    liveUrl: "https://a7-bazar-dor-gamma.vercel.app/",
    githubUrl: "https://github.com/mamun8280/a7_bazar_dor",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Better Auth"],
    features: [
      "Browse prices for everyday products by category.",
      "See listed prices and percentage changes.",
      "Review a broad range of essential goods in one place.",
      "Use a responsive interface on desktop and mobile."
    ],
    challenge: "Preparing the site for deployment and making sure the production build and live pages loaded correctly.",
    improvements: [
      "Add location-based market comparisons.",
      "Show historical price trends with simple charts.",
      "Add date filters and a clearer source or update-time indicator for prices."
    ]
  },
  {
    slug: "bangla-news-24",
    number: "03",
    name: "Bangla News 24",
    category: "News portal",
    shortDescription: "A Bengali-language news portal with news sections for readers to explore current stories.",
    description: "Bangla News 24 organizes Bengali-language news into sections such as national news, world, economy, health, sports, and technology so readers can browse stories by topic.",
    image: "/projects/news.svg",
    liveUrl: "https://bangla-news-24-tan.vercel.app/",
    githubUrl: "https://github.com/mamun8280/bangla-news-24",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI", "MongoDB", "Better Auth"],
    features: [
      "Browse stories across news categories.",
      "Explore latest and featured news.",
      "Read Bengali-language news in a clean layout.",
      "Navigate the site on desktop, tablet, and mobile."
    ],
    challenge: "Handling production deployment and checking that the live application rendered correctly after build and release.",
    improvements: [
      "Add keyword search and saved articles.",
      "Improve article discovery with related-story recommendations.",
      "Add reader-friendly controls such as font-size adjustment."
    ]
  }
];
