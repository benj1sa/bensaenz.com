// Your work page. Edit freely: add entries, reorder, change categories.
//
// Each entry:
//   title  bold text
//   years  optional, shown gray in parentheses
//   link   optional; a URL, or a page on your site like "/work/umd-loop-mars-rover/"
//   tags   which category buttons it appears under
//
// Sources: your current bensaenz.com and what you've told me about your work.
// Fill in the blank years and check everything against your LinkedIn.
export default {
  // The category buttons, in order. "all" is added automatically; empty ones are hidden.
  categories: ["software", "research", "robotics", "people", "teaching"],

  sections: [
    {
      heading: "now",
      entries: [
        { title: "Building Atlas, a platform for undergraduate professional & academic development", link: "/work/css-atlas/", tags: ["software", "people"] },
      ],
    },
    {
      heading: "work",
      entries: [
        { title: "Software Consultant", years: "2026-", tags: ["software"] },
        { title: "Engineer, Comcast", years: "2025-2026", tags: ["software"] },
        { title: "Founding Engineer, Valley AI (MIT AI Venture Studio × Harvard Innovation Labs) (exited)", years: "2024-2025", tags: ["software", "research"] },
        { title: "Engineer, Easy Dynamics", years: "2024", tags: ["software"] },
        { title: "Integration Sub-Team Member, UMD Loop", years: "2024", link: "/work/umd-loop-mars-rover/", tags: ["robotics"] },
        { title: "Coordinator & Lead Engineer, CSS", years: "2023-", tags: ["people", "software"] },
        { title: "STEM Tutor", years: "2023-", tags: ["teaching"] },
      ],
    },
    {
      heading: "projects",
      entries: [
        { title: "Breaking LLaVA with small image perturbations", years: "2026", link: "/work/llava-visual-jailbreaks/", tags: ["research"] },
        { title: "SleepSense", years: "2026", link: "/work/sleepsense/", tags: ["research", "software"] },
        { title: "CSS Atlas", years: "2025-", link: "/work/css-atlas/", tags: ["software"] },
        { title: "SAIL", years: "2025", tags: ["software"] },
        { title: "UMD Loop Mars Rover", years: "2024", link: "/work/umd-loop-mars-rover/", tags: ["robotics"] },
        { title: "Aether Gravitational Lensing", years: "2023-2025", link: "/work/aether-gravitational-lensing/", tags: ["research"] },
      ],
    },
    {
      heading: "recognition",
      entries: [
        { title: "Top Gold, MIT AI Venture Studio (Valley AI)", years: "2025", tags: ["software", "research"] },
        { title: "AmazonNEXT Scholar", years: "2022", tags: ["software"] },
      ],
    },
  ],
};
