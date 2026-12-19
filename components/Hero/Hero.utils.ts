import { contactLinks } from "@/components/Contact/Contact.constants";
import { credentials } from "@/components/Credentials/Credentials.constants";
import { experiences } from "@/components/Experience/Experience.constants";
import { YEARS_OF_EXPERIENCE } from "@/components/Hero/Hero.constants";
import { projects } from "@/components/Projects/Projects.constants";

/** The four figures of the hero's stat strip, counted from the section data */
export const getReadout = () => [
  { label: "Experience", value: YEARS_OF_EXPERIENCE, unit: "years" },
  { label: "Roles", value: String(experiences.length), unit: "held" },
  { label: "Projects", value: String(projects.length), unit: "featured" },
  { label: "AWS credentials", value: String(credentials.length), unit: "cert & badges" },
];

/** The URL of a contact link, found by its name */
export const getContactHref = (name: string) =>
  contactLinks.find((link) => link.name === name)?.href ?? "/#contact";

/** Padding of a stat cell: the first column of each row hugs the edge, except the third cell on wide screens */
export const getReadoutCellPadding = (index: number) =>
  `${index % 2 === 0 ? "pl-0" : "pl-6"} ${index === 2 ? "lg:pl-6" : ""}`;
