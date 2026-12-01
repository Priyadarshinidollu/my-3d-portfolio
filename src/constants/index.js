import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  mongodb,
  git,
  Cognizant,
  dotnet,
  nodejs,
  azure,
  mysql,
  // certification
  azureSql,
  dotnetCerticication,
  reactHacker,
  ReactCertification,
  udemy,
  hackerRank,
} from "../assets";
export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  { id: "tech", title: "Skills" },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Architect",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Cloud Engineer (Azure)",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Azure",
    icon: azure,
  },

  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "DotNet Core WebApi",
    icon: dotnet,
  },
  // {
  //   name: ".Net",
  //   icon: nodejs,
  // },
  {
    name: "git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Jr. Software Engineer (Microsoft Virtual Development)",
    company_name: "Cognizant Technology Solutions",
    icon: Cognizant,
    iconBg: "#ffffff",
    date: "June 2023 - March 2024",
    points: [
      "Developed and enhanced user profile management interfaces using React.js.",
      "Built interactive UI functionalities for updating user information and managing notification preferences.",
      "Created reusable React components to improve code maintainability and consistency.",
      "Integrated frontend components with REST APIs to display and update application data.",
      "Implemented form handling and UI validations to improve data accuracy.",
      "Worked on generating and displaying audit reports based on customer requirements.",
      "Participated in frontend code reviews, testing, debugging, and resolving UI-related issues.",
    ],
  },
  {
    title: "Jr. Software Engineer (Microsoft System Center)",
    company_name: "Cognizant Technology Solutions",
    icon: Cognizant,
    iconBg: "#ffffff",
    date: "April 2024 - October 2024",
    points: [
      "Developed interactive frontend components using React.js for Inventory Management and Product Management functionalities.",
      "Designed responsive and user-friendly interfaces for managing inventory and product information.",
      "Implemented reusable UI components to maintain consistency across application screens.",
      "Developed dashboard interfaces to display system monitoring information and operational metrics.",
      "Integrated dashboard UI components with REST APIs to display system information.",
      "Implemented role-based UI rendering to control feature visibility based on user permissions.",
      "Contributed to automated issue management interfaces for displaying server-related issues.",
      "Developed issue monitoring dashboard components to track and display server status.",
      "Participated in troubleshooting, Agile development activities, and code reviews.",
    ],
  },
  {
    title: "Independent Full Stack Developer",
    company_name: "Freelance / Independent Project - Doll Eats ",
    icon: "https://images.emojiterra.com/google/android-12l/512px/1f4bb.png",
    iconBg: "#E6DEDD",
    date: "June 2026 - Present",
    liveLink: "https://doll-eats.vercel.app/",
    points: [
      "Independently designed and developed Doll Eats, a food-related web application using Next.js.",
      "Built responsive and interactive user interfaces using modern frontend development practices.",
      "Used PostgreSQL for relational database management and data storage.",
      "Worked on frontend architecture, application functionality, and database integration.",
      "Managed the development lifecycle, including implementation, debugging, and testing.",
    ],
  },
];

const certifications = [
  {
    name: "React Ceritification",
    issuedBy: "Udemy",
    icon: udemy,
    skills: [
      {
        name: "HTML",
        color: "blue-text-gradient",
      },
      {
        name: "CSS",
        color: "green-text-gradient",
      },
      {
        name: "JavaScript",
        color: "pink-text-gradient",
      },
    ],
    image: ReactCertification,
    // link: "https://media.licdn.com/dms/image/v2/D561FAQG55sr1f-XDWg/feedshare-document-cover-images_1280/feedshare-document-cover-images_1280/0/1682097246005?e=1733990400&v=beta&t=vOTLYZgdopjjPiXUmJeycNaeFDy8NJ5U6WuKlowweVs",
  },
  {
    name: "DotNet Cerification",
    issuedBy: "Udemy",
    skills: "React,Tailwind Css ,Redux and Vercel ",
    icon: udemy,
    skills: [
      {
        name: " C#",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "red-text-gradient",
      },

      {
        name: "MongoDB",
        color: "pink-text-gradient",
      },
    ],
    image: dotnetCerticication,
    // link: "https://media.licdn.com/dms/image/v2/C561FAQHVD6BUknwQFw/feedshare-document-cover-images_1280/feedshare-document-cover-images_1280/0/1672569005067?e=1733990400&v=beta&t=f4hmQhacFv4jsup8Yj4ahCRNFDnwHBD5-oBm6erM1bo",
  },
  {
    name: "Azure SQL",
    issuedBy: "Udemy",
    icon: udemy,
    skills: [
      {
        name: "Cloud",
        color: "blue-text-gradient",
      },
      {
        name: "MySQL",
        color: "green-text-gradient",
      },
    ],
    image: azureSql,
    // link: "https://media.licdn.com/dms/image/v2/C561FAQEnvUHtcwmvLw/feedshare-document-cover-images_1280/feedshare-document-cover-images_1280/0/1671870014540?e=1733990400&v=beta&t=QRhF2UfkXmehKMoUZvJ_8HIJziyxHiPKGVS1lfrsVxY",
  },
];

const achievements = [
  {
    name: "Certificate of Accomplishment Frontend (React)",
    issuedBy: "Hacker Rank",
    icon: hackerRank,
    skills: [
      {
        name: "React Js",
        color: "blue-text-gradient",
      },
      {
        name: "Redux",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind Css",
        color: "pink-text-gradient",
      },
    ],
    image: reactHacker,
    link: "https://www.hackerrank.com/certificates/04b0d42cb9c1",
  },
];
const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: "",
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: "",
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: "tripguide",
    source_code_link: "https://github.com/",
  },
];

export {
  services,
  technologies,
  experiences,
  certifications,
  achievements,
  projects,
};
