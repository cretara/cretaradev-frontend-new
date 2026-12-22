import { degree } from "@/components/Education/Education.constants";

const DegreeCard = () => (
  <article data-testid="education-degree" className="panel panel-probe rounded-card p-7 lg:col-span-2">
    <p className="label-mono text-faint">Degree · {degree.year}</p>
    <h3 className="mt-3 text-3xl leading-tight font-semibold tracking-tight">{degree.title}</h3>
    <p className="mt-2 leading-relaxed text-muted">{degree.school}</p>
  </article>
);

export default DegreeCard;
