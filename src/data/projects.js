import spotifyImage from "../assets/images/projects/spotify.webp";
import adiImage from "../assets/images/projects/adi.webp";
import hovlyImage from "../assets/images/projects/hovly.webp";
import gitAgentImage from "../assets/images/projects/git-agent.webp";
import hovlyScene1400 from "../assets/images/illustrations/project-hovly-1400.webp";
import hovlyScene2400 from "../assets/images/illustrations/project-hovly-2400.webp";
import spotScene1400 from "../assets/images/illustrations/project-spotcalendar-1400.webp";
import spotScene2400 from "../assets/images/illustrations/project-spotcalendar-2400.webp";
import postuloImage from "../assets/images/projects/postulo.webp";
import dinoteamImage from "../assets/images/projects/dinoteam.webp";
import mamsImage from "../assets/images/projects/mams.webp";
import ilianImage from "../assets/images/projects/ilian.webp";

export const PROJECT_GROUPS = ["devops", "fullstack", "frontend", "tools"];

export const repoHost = (url) => (url.includes("gitlab.com") ? "GitLab" : "GitHub");

export const projects = [
  {
    id: 2,
    group: "devops",
    title: "Hovly",
    featured: true,
    image: hovlyImage,
    scene: { w1400: hovlyScene1400, w2400: hovlyScene2400 },
    link: "https://hovly-production.up.railway.app/",
    repo: "https://gitlab.com/erwanmarega/hovly",
    tags: ["Nuxt", "TypeScript", "Supabase", "Docker", "CI/CD", "Railway"],
  },
  {
    id: 0,
    group: "fullstack",
    title: "SpotCalendar",
    featured: true,
    image: spotifyImage,
    scene: { w1400: spotScene1400, w2400: spotScene2400 },
    link: "https://spotcalendar.fr",
    repo: "https://github.com/erwanmarega/spotcalendar",
    tags: ["React", "Node.js", "Spotify API"],
  },
  {
    id: 4,
    group: "fullstack",
    title: "Postulo",
    cv: false,
    image: postuloImage,
    link: "https://postulo.fr",
    repo: "https://github.com/erwanmarega/careerly",
    tags: ["Next.js", "NestJS", "Prisma", "Stripe", "Docker"],
  },
  {
    id: 3,
    group: "frontend",
    title: "ADI",
    image: adiImage,
    link: "https://adi-soci-t.vercel.app/",
    repo: "https://github.com/erwanmarega/adi-soci-t-",
    tags: ["Vue.js", "TypeScript", "Tailwind"],
  },
  {
    id: 5,
    group: "frontend",
    title: "DinoTeam",
    image: dinoteamImage,
    link: "https://dinoteam.fr",
    repo: "https://github.com/erwanmarega/dino-team",
    tags: ["Vue.js", "Vite", "Node.js", "Resend", "Railway"],
  },
  {
    id: 6,
    group: "frontend",
    title: "Mams",
    image: mamsImage,
    link: "https://portfolio-mams.vercel.app/",
    tags: ["Vue.js", "Tailwind", "GSAP", "Vercel"],
  },
  {
    id: 7,
    group: "frontend",
    title: "Ilian",
    cv: false,
    image: ilianImage,
    link: "https://portfolio-ilian-rdrv.vercel.app/",
    repo: "https://github.com/erwanmarega/portfolio-ilian",
    tags: ["Vue.js", "Tailwind", "GSAP", "Lenis", "Vercel"],
  },
  {
    id: 1,
    group: "tools",
    title: "Git Agent",
    image: gitAgentImage,
    link: "https://git-agent-steel.vercel.app/",
    repo: "https://github.com/erwanmarega/git-agent",
    tags: ["TypeScript", "CLI", "Claude API"],
  },
];
