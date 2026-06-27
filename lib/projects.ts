export type Project = {
  slug: string;
  title: string;
  year: string;
  description: string; // one-liner shown in the list
  content: string;     // longer text shown on the project page
};

export const projects: Project[] = [
  {
    slug: "project-one",
    title: "Project One",
    year: "2024",
    description: "Short description of what this was.",
    content: "Longer write-up about the project. Replace this with real content.",
  },
  {
    slug: "project-two",
    title: "Project Two",
    year: "2023",
    description: "Short description of what this was.",
    content: "Longer write-up about the project. Replace this with real content.",
  },
];
