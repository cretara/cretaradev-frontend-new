import type { SkillCategory } from "@/types/skill-category";

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Backend",
    skills: [
      { name: "Java", level: "Expert", years: 9, orMore: true },
      { name: "Spring Boot", level: "Expert", years: 9, orMore: true },
      { name: "REST APIs", level: "Expert", years: 9, orMore: true },
      { name: "PHP", level: "Expert", years: 9, orMore: true },
      { name: "Spring Batch", level: "Expert", years: 7 },
      { name: "Spring Cloud", level: "Expert", years: 4 },
      { name: "Microservices", level: "Expert", years: 4 },
      { name: "Python", level: "Advanced", years: 2 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "Angular", level: "Expert", years: 9, orMore: true },
      { name: "React", level: "Expert", years: 5 },
      { name: "PrimeNG", level: "Expert", years: 5 },
      { name: "Sass", level: "Expert", years: 9, orMore: true },
      { name: "Bootstrap", level: "Expert", years: 9, orMore: true },
      { name: "JavaScript", level: "Advanced", years: 9, orMore: true },
      { name: "TypeScript", level: "Advanced", years: 5 },
      { name: "Micro Frontends", level: "Advanced", years: 6 },
    ],
  },
  {
    title: "Data",
    skills: [
      { name: "SQL", level: "Expert", years: 9, orMore: true },
      { name: "MySQL", level: "Expert", years: 9, orMore: true },
      { name: "PostgreSQL", level: "Expert", years: 7 },
      { name: "Oracle Database", level: "Advanced", years: 9, orMore: true },
      { name: "Amazon Athena", level: "Advanced", years: 3 },
      { name: "AWS Glue", level: "Advanced", years: 3 },
      { name: "MongoDB", level: "Advanced", years: 2 },
      { name: "GraphQL", level: "Advanced", years: 2 },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS", level: "Expert", years: 3 },
      { name: "Kubernetes", level: "Expert", years: 9, orMore: true },
      { name: "CI/CD", level: "Expert", years: 9, orMore: true },
      { name: "Keycloak", level: "Expert", years: 9, orMore: true },
      { name: "Nginx", level: "Expert", years: 9, orMore: true },
      { name: "GitHub Actions", level: "Expert", years: 7 },
      { name: "AWS CDK", level: "Advanced", years: 3 },
      { name: "Docker", level: "Intermediate", years: 8 },
    ],
  },
  {
    title: "Testing & Observability",
    skills: [
      { name: "REST API Testing", level: "Expert", years: 9, orMore: true },
      { name: "Playwright", level: "Expert", years: 8 },
      { name: "End-to-End Testing", level: "Expert", years: 3 },
      { name: "Prometheus", level: "Advanced", years: 8 },
      { name: "Grafana", level: "Advanced", years: 3 },
      { name: "Grafana Loki", level: "Advanced", years: 3 },
      { name: "Tempo", level: "Advanced", years: 3 },
      { name: "Cypress", level: "Advanced", years: 1 },
    ],
  },
  {
    title: "Architecture & Leadership",
    skills: [
      { name: "Software Architecture", level: "Advanced", years: 9, orMore: true },
      { name: "Cloud Architecture", level: "Advanced", years: 6 },
      { name: "Agile Project Management", level: "Expert", years: 9, orMore: true },
      { name: "Scrum", level: "Expert", years: 9, orMore: true },
      { name: "Kanban", level: "Expert", years: 9, orMore: true },
      { name: "Team Leadership", level: "Advanced", years: 8 },
      { name: "Interviewing", level: "Expert", years: 6 },
      { name: "Web Accessibility", level: "Advanced", years: 9, orMore: true },
    ],
  },
  {
    title: "AI-assisted Development",
    skills: [
      { name: "AI-assisted Development", level: "Expert", years: 3 },
      { name: "AI Agents", level: "Expert", years: 3 },
      { name: "GitHub Copilot", level: "Expert", years: 3 },
      { name: "Generative AI Tools", level: "Expert", years: 3 },
      { name: "Claude", level: "Advanced", years: 2 },
    ],
  },
  {
    title: "Mobile",
    skills: [
      { name: "Mobile App Architecture", level: "Expert", years: 8 },
      { name: "Mobile Development & Deployment", level: "Expert", years: 8 },
      { name: "Android", level: "Expert", years: 4 },
      { name: "Push Notifications", level: "Advanced", years: 4 },
      { name: "Ionic", level: "Intermediate", years: 5 },
      { name: "Capacitor", level: "Intermediate", years: 4 },
    ],
  },
];
