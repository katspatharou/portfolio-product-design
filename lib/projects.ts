export type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "h3"; text: string }
  | {
      type: "image-card";
      src: string;
      alt: string;
      title?: string;
      note?: string;
      width?: number;
      height?: number;
      size?: "sm";
      /* In a grid-layout project, render this image at half-column width so two
         consecutive halves sit side by side. Ignored outside grid layout. */
      half?: boolean;
    };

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
  /* "grid": lay sections out on a 2-column grid — full/half-width images with
     body text confined to the right column. Omit for the default flow layout. */
  layout?: "grid";
  /* When set, the top of the page is a full-width hero band (background colour
     behind a centred image) with the title/subtitle/meta as text below it,
     instead of the default coloured cover card. */
  hero?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    background?: string;
  };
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
    subtitle: "Branding and cover design for a small-format literary imprint",
    year: "2018",
    context: "BA project",
    discipline: "Book cover design / Branding",
    role: "Concept, identity & cover design",
    timeline: "2018",
    tools: ["Photoshop", "Illustrator", "InDesign"],
    layout: "grid",
    hero: {
      src: "/projects/small-editions/intro-header.gif",
      alt: "Small Editions animated series opener",
      width: 900,
      height: 711,
      background: "#1a1917",
    },
    sections: [
      {
        heading: "Overview",
        blocks: [
          {
            type: "p",
            text: "A Bachelor's project to create a visual identity for a fictional publishing house and to establish the direction and aesthetic of the designs for its book collections. The “client” is Small Editions, a publisher of pocket-sized books based in Greece that exports its products abroad.",
          },
        ],
      },
      {
        heading: "Identity",
        blocks: [
          {
            type: "p",
            text: "The logo is a simple, typographic mark that can sit within the book covers without clashing with the rest of the design elements.",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/logo.jpg",
            alt: "Small Editions logo in black and reversed white",
            width: 1920,
            height: 960,
          },
        ],
      },
      {
        heading: "Books",
        blocks: [
          {
            type: "p",
            text: "Three collections were created to serve as samples of the company's publications: “Kafka”, “The Beats” and “C.P. Cavafy”.",
          },
        ],
      },
      {
        heading: "Collection 01 — Kafka",
        blocks: [
          {
            type: "image-card",
            src: "/projects/small-editions/kafka-intro.jpg",
            alt: "Kafka collection index listing three novels",
            width: 1920,
            height: 686,
          },
          {
            type: "p",
            text: "These books feature protagonists who have been pushed aside from society and are struggling to find their place in the world. In ‘Metamorphosis’, Gregor Samsa is alienated by his family because of his new form; in ‘The Trial’, Joseph K. cannot receive justice because of an inaccessible system; and in ‘The Castle’, K. struggles to fit into a community that neither accepts nor rejects him. The second common element of the books is the surreal character of Kafka’s worlds that these protagonists live in.",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/kafka-books.jpg",
            alt: "Front, spine and back covers of the three Kafka volumes",
            width: 1920,
            height: 3388,
          },
          {
            type: "p",
            text: "I chose to illustrate the themes by using only typography. The title and author’s name are literally “pushed aside” towards the margins of the covers, while the distorted letters in the background reference the surreal elements of the stories.",
          },
        ],
      },
      {
        heading: "Collection 02 — The Beats",
        blocks: [
          {
            type: "image-card",
            src: "/projects/small-editions/the-beats-intro.jpg",
            alt: "The Beats collection index listing three titles",
            width: 1920,
            height: 686,
          },
          {
            type: "p",
            text: "This collection features works of the three most influential members of the Beat Generation, a literary movement that started in the 1950s. They rejected the status quo of American life and wanted to find greater meaning in life through experimentation with art, drugs, spirituality and sexuality.",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/the-beats-books.jpg",
            alt: "Front, spine and back covers of the three Beats volumes",
            width: 1920,
            height: 3389,
          },
          {
            type: "p",
            text: "The roughly drawn lettering expresses the rebellious and raw character of the Beat Generation, set on top of shapes and photographs that portray young people from their era.",
          },
        ],
      },
      {
        heading: "Collection 03 — C.P. Cavafy",
        blocks: [
          {
            type: "image-card",
            src: "/projects/small-editions/cp-cavafy-intro.jpg",
            alt: "C.P. Cavafy collection index listing four volumes",
            width: 1920,
            height: 686,
          },
          {
            type: "p",
            text: "Creating this collection was prompted by the opening of the Cavafy archive to the public by the Onassis Foundation. This archive contains digitised pages of all his papers and notebooks — including personal letters, various notes and the unfinished poems that are included in this collection. For these covers, I created a collage of elements that resemble scraps from personal notebooks and diaries.",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/cp-cavafy-books.jpg",
            alt: "Front, spine and back covers of the four C.P. Cavafy volumes",
            width: 1920,
            height: 4466,
          },
        ],
      },
      {
        heading: "Further brand exploration",
        blocks: [
          {
            type: "p",
            text: "To better define the brand's visuals, a business card, a few bags and some packaging were designed.",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/cards.jpg",
            alt: "Small Editions business cards, front and back",
            width: 1920,
            height: 1235,
          },
          {
            type: "image-card",
            src: "/projects/small-editions/paper-bag.jpg",
            alt: "Black paper bag with wordmark and tagline",
            width: 1920,
            height: 1234,
          },
          {
            type: "image-card",
            src: "/projects/small-editions/tote-bag-white.jpg",
            alt: "Natural canvas tote bag with wordmark and tiled pattern",
            width: 1920,
            height: 1235,
            half: true,
          },
          {
            type: "image-card",
            src: "/projects/small-editions/tote-bag-black.jpg",
            alt: "Black tote bag with Kafka collection artwork",
            width: 1920,
            height: 1235,
            half: true,
          },
          {
            type: "image-card",
            src: "/projects/small-editions/gift-packaging.jpg",
            alt: "Gift wrap tiled with the Small wordmark and per-author seals",
            width: 1920,
            height: 752,
          },
          {
            type: "image-card",
            src: "/projects/small-editions/kafka-sticker.jpg",
            alt: "Kafka die-cut seal",
            width: 443,
            height: 446,
            size: "sm",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/the-beats-sticker.jpg",
            alt: "The Beats die-cut seal reading Beatniks",
            width: 443,
            height: 446,
            size: "sm",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/cp-cavafy-sticker.jpg",
            alt: "C.P. Cavafy die-cut seal",
            width: 443,
            height: 446,
            size: "sm",
          },
          {
            type: "image-card",
            src: "/projects/small-editions/small-editions-sticker.jpg",
            alt: "Small Editions master brand seal",
            width: 443,
            height: 446,
            size: "sm",
          },
        ],
      },
    ],
    content: "",
  },
];
