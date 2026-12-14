export interface Skill {
    name: string;
    level: "Expert" | "Advanced" | "Intermediate";
    years: number;
    orMore?: boolean; // true renders as "9+"
}
