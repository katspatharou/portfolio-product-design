export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "h3"; text: string }
  | { type: "image-card"; src: string; alt: string; title: string; note?: string };

export type ProjectSection = {
  heading: string;
  blocks: Block[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  year: string;
  context: string;
  discipline: string;
  role?: string;
  timeline?: string;
  status?: string;
  link?: string;
  tools?: string[];
  color?: string;
  sections?: ProjectSection[];
  content: string;
};

export const projects: Project[] = [
  {
    slug: "scrum-poker-planning",
    title: "Scrum Poker Planning",
    subtitle: "Designing an agile planning open-source tool",
    year: "2023",
    context: "w/ Moby IT",
    discipline: "UI/UX design",
    role: "UI/UX design",
    timeline: "March 2023 (3 weeks)",
    status: "Live, 1.000 users",
    link: "https://poker-planning.net/",
    tools: ["Figma"],
    color: "#3B82F6",
    sections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "Moby IT's founder was leading an engineering team that needed a poker planning tool to estimate work remotely. Existing options were either expensive or too complex. In collaboration with them, I designed a simple tool, focusing on creating an experience with minimal friction. After using it internally successfully, Moby IT open-sourced it to help other teams with the same problem. The tool has reached 1K monthly users organically over three years.",
          },
        ],
      },
      {
        heading: "Challenge",
        blocks: [
          {
            type: "p",
            text: "The team needed a planning poker tool before their upcoming project started. Paying for a subscription felt wasteful. It was expensive, packed with features they'd never use, with a complicated UI to match, and it meant linking accounts for the whole team just to get started. So the team lead decided to build one instead: no accounts required, only the essentials, and a simple interface.",
          },
        ],
      },
      {
        heading: "Constraints",
        blocks: [
          {
            type: "ul",
            items: [
              "Timeline: Had to be ready before the team's upcoming project started",
              "Team: Designer + developer only, no dedicated QA",
            ],
          },
        ],
      },
      {
        heading: "Process",
        blocks: [
          { type: "p", text: "Given the tight deadline, this was my approach:" },
          { type: "h3", text: "Problem definition" },
          {
            type: "p",
            text: "I collaborated directly with the team leader who had experience of using multiple poker planning tools. Together we identified the core problems and needs and defined the scope.",
          },
          { type: "h3", text: "Design & validation" },
          {
            type: "p",
            text: "Created high-fidelity designs in Figma, communicating regularly with the team leader to validate the flows and to check if everything is technically feasible.",
          },
          { type: "h3", text: "Launch" },
          {
            type: "p",
            text: "Polished the designs and prepared them for handoff. After development, the team ran test sessions and the tool went into production and was open-sourced.",
          },
        ],
      },
      {
        heading: "Flows & Designs",
        blocks: [
          {
            type: "image-card",
            src: "/projects/scrum-poker/home.png",
            alt: "Home screen",
            title: "Home",
            note: 'Single entry point with one action: "Start here".',
          },
          {
            type: "image-card",
            src: "/projects/scrum-poker/room-creation.png",
            alt: "Room creation screen",
            title: "Room creation",
            note: "Enter username, choose role, and create the room. The same interface handles joining via shared link.",
          },
          {
            type: "image-card",
            src: "/projects/scrum-poker/voting-results.png",
            alt: "Voting results screen",
            title: "Voting results",
            note: "A 3-second countdown reveals all votes and the average. Voting interface and spectator mode are variants of this screen.",
          },
        ],
      },
      {
        heading: "Outcome",
        blocks: [
          { type: "h3", text: "Shipped on schedule" },
          {
            type: "p",
            text: "The app was delivered in 3 weeks. The team used it successfully and continued using it for planning sessions about upcoming projects.",
          },
          { type: "h3", text: "Organic growth" },
          {
            type: "p",
            text: "Reached 1K+ users over three years with minimal promotion after its launch, showing that simplicity and planning with zero friction is a priority for more teams.",
          },
          { type: "h3", text: "Open source" },
          {
            type: "p",
            text: "Released on GitHub, allowing other teams to use and adapt it freely.",
          },
        ],
      },
    ],
    content: "",
  },
  {
    slug: "small-editions",
    title: "Small Editions",
    year: "2018",
    context: "BA project",
    discipline: "Book cover design / Branding",
    content: "",
  },
];
