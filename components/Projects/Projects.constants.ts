import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Pediatotem",
    category: "Healthcare",
    description: "Web front-ends, cloud back-end, patient and doctor apps and an Android totem for pediatric practices.",
    technologies: ["Angular", "Ionic", "Spring Boot", "Keycloak", "MySQL"],
    link: "https://pediatotem.it/",
  },
  {
    id: 2,
    title: "GoMed",
    category: "Healthcare",
    description: "Design, implementation and maintenance of the applications of the GoMed project, as team leader.",
    technologies: [],
    link: "https://gomed.it/",
  },
  {
    id: 3,
    title: "SUAP one-stop shop",
    category: "Public administration",
    description: "Online counter for business activities of the Abruzzo Region, used by over 100 municipal administrations.",
    technologies: ["Java", "Tomcat", "MySQL", "Linux"],
    link: "https://suap.egov.regione.abruzzo.it",
  },
  {
    id: 4,
    title: "Veneto Region archive",
    category: "Public administration",
    description: "Archive portal and web services for the Regional Archival Center of the Veneto Region.",
    technologies: ["Java", "Spring", "GWT", "Elasticsearch", "Oracle"],
    link: "https://siar.regione.veneto.it",
  },
  {
    id: 5,
    title: "School vouchers portal",
    category: "Public administration",
    description: "Portal to request and manage school vouchers in the Veneto Region.",
    technologies: ["Java", "JBoss", "Oracle"],
    link: "https://web1.regione.veneto.it/RichiestaBS/",
  },
  {
    id: 6,
    title: "Youth Guarantee",
    category: "Public administration",
    description: "Information system for the Youth Guarantee project of the Abruzzo Region, from design to training.",
    technologies: [],
  },
  {
    id: 7,
    title: "Telemedicine services",
    category: "Healthcare",
    description: "Infrastructure and software for specialised telemedicine across the six regional health authorities of Abruzzo.",
    technologies: ["Linux", "Apache", "PHP", "MySQL", "Moodle"],
  },
];

export const PROJECTS_SECTION_INDEX = "04";
export const PROJECTS_SECTION_LABEL = "Projects";
