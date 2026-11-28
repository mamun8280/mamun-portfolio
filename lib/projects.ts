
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
  clientGithubUrl?: string;
  serverGithubUrl?: string;
  stack: string[];
  features: string[];
  challenge: string;
  improvements: string[];
};

export const projects: Project[] = [
  {
    slug: "rentora",
    number: "01",
    name: "Rentora",
    category: "Full-Stack Equipment Rental Marketplace",
    shortDescription:
      "A modern equipment rental marketplace where customers can discover, book, and rent equipment while owners manage their listings.",
    description:
      "Rentora is a full-stack equipment rental marketplace designed to connect equipment owners with customers. Owners can manage their equipment listings and rental requests, while customers can explore available equipment, make bookings, and complete online payments. The platform also provides a dedicated admin dashboard for managing users, equipment, and rental activities.",
    image: "/projects/images/rentora.png",
    liveUrl: "https://rentora-client-livid.vercel.app/",
    githubUrl: "https://github.com/mamun8280/rentora-client",
    clientGithubUrl: "https://github.com/mamun8280/rentora-client",
    serverGithubUrl: "https://github.com/mamun8280/Rentora-server",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Lucide React",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Google OAuth",
      "JWT",
      "Stripe"
    ],
    features: [
      "Role-based access with separate Admin, Owner, and Customer dashboards.",
      "Equipment management: owners can add, update, and delete equipment listings.",
      "Equipment discovery with browsing, searching, and filtering options.",
      "Rental booking workflow with booking and rental management.",
      "Stripe integration for secure online payment processing."
    ],
    challenge:
      "Building a complete rental workflow with multiple user roles, protected routes, equipment availability, booking management, and Stripe payment integration while keeping frontend and backend operations synchronized.",
    improvements: [
      "Add advanced equipment recommendations and smarter search.",
      "Introduce rental analytics and revenue reports for equipment owners.",
      "Improve booking notifications and real-time rental status updates."
    ]
  },
  {
    slug: "kindnest",
    number: "02",
    name: "KindNest",
    category: "Community & Social Development Platform",
    shortDescription:
      "A community-driven platform that helps people discover, create, and participate in meaningful social development events.",
    description:
      "KindNest is a full-stack community platform built to bring people together through social development and volunteer activities. Authenticated users can create and manage events, explore upcoming community initiatives, and participate in activities. The platform includes secure authentication and social login to make community engagement easier.",
    image: "/projects/images/kindnest.png",
    liveUrl: "https://kindnest-one.vercel.app/",
    githubUrl: "https://github.com/mamun8280/kindnest",
    clientGithubUrl: "https://github.com/mamun8280/kindnest",
    serverGithubUrl: "https://github.com/mamun8280/KindNest-server",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Lucide React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "JWT",
      "Google OAuth",
      "GitHub OAuth"
    ],
    features: [
      "Secure user registration and login with Google and GitHub social authentication.",
      "Create, edit, delete, and manage community development events.",
      "Explore upcoming events and view detailed event information.",
      "Join community activities and manage participation."
    ],
    challenge:
      "Implementing secure authentication, protected event management, and a smooth user experience while connecting the Next.js frontend with the Express and MongoDB backend.",
    improvements: [
      "Add event search and advanced filtering.",
      "Introduce notifications for event updates and participation.",
      "Provide organizers with event participation insights and analytics."
    ]
  },
  {
    slug: "bazar-dor",
    number: "03",
    name: "Bazar Dor",
    category: "Daily Market Price Information Platform",
    shortDescription:
      "A daily market-price platform that helps users explore the prices of essential products and understand price changes.",
    description:
      "Bazar Dor is a market-price information platform focused on everyday essentials. Users can explore products across categories such as rice, lentils, oil, vegetables, fish, meat, dairy, and spices. The platform presents listed prices and price movements through a responsive and easy-to-use interface.",
    image: "/projects/images/bazardor.png",
    liveUrl: "https://a7-bazar-dor-gamma.vercel.app/",
    githubUrl: "https://github.com/mamun8280/a7_bazar_dor",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth"
    ],
    features: [
      "Browse everyday essential products across multiple categories.",
      "Explore listed market prices and percentage changes.",
      "Review different types of daily necessities in one platform.",
      "Responsive interface for desktop, tablet, and mobile devices."
    ],
    challenge:
      "Organizing product and price information into a clear, user-friendly experience while preparing the application for production deployment.",
    improvements: [
      "Add location-based market price comparisons.",
      "Introduce historical price trends with interactive charts.",
      "Add date filters and clear price update timestamps."
    ]
  }
];
