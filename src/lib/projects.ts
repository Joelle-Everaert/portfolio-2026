import lookout from "@/assets/projects/lookout-feed.png";
import vitalessence from "@/assets/projects/vitalessence.png";
import friendsLeague from "@/assets/projects/friends-league-matches.png";
import portfolio2024 from "@/assets/projects/portfolio-2024-hero.png";

export const PROJECTS = [
  {
    title: "Lookout",
    meta: "Side project · Web app · 2026",
    url: "https://lookout.joelle-everaert.com/ai",
    image: lookout,
    alt: "Lookout's AI feed listing Hacker News and Lobsters articles sorted by topic",
    description:
      "Tech-watch app I built for myself: articles from Hacker News and Lobsters sorted by topic, with an LLM that summarises each one in three points.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "LLM APIs"],
  },
  {
    title: "Vitalessence",
    meta: "Client work · Website · 2026",
    url: "https://vitalessence.joelle-everaert.com/",
    image: vitalessence,
    alt: "Vitalessence homepage with a yoga photo in the grass and the coach's introduction",
    description:
      "Showcase site for a Brussels yoga and plant-based nutrition coach, with appointment booking.",
    stack: ["Astro", "React", "Tailwind CSS", "Cal.com", "Resend"],
  },
  {
    title: "Friends League",
    meta: "Side project · Web app · 2026",
    url: "https://friendsleague.be/",
    image: friendsLeague,
    alt: "Friends League match list showing World Cup 2026 scores with team flags",
    description:
      "World Cup 2026 prediction game: private leagues, bets on every match, bonuses and a live ranking. Google/Apple auth, i18n in EN, FR and NL.",
    stack: ["React", "TypeScript", "TanStack Query", "Capacitor", "Django"],
  },
  {
    title: "Portfolio 2024",
    meta: "Side project · Website · 2024",
    url: "https://portfolio-2024.joelle-everaert.com/",
    image: portfolio2024,
    alt: "Hero of the 2024 portfolio: name and job title over a glowing blue grid",
    description:
      "Previous version of this site: one-page portfolio built with React, Vite, Tailwind and Styled Components, with scroll animations and an experience timeline.",
    stack: ["React", "Vite", "Tailwind CSS", "Styled Components"],
  },
];
