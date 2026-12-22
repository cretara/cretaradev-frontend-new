import { languages } from "@/components/Education/Education.constants";

const LanguagesCard = () => (
  <article data-testid="education-languages" className="panel panel-probe rounded-card p-7 lg:col-span-2">
    <h3 className="label-mono text-faint">Languages</h3>
    <ul className="mt-3 flex flex-col gap-1">
      {languages.map((language) => (
        <li key={language.name} className="text-xl font-semibold">
          {language.name}
          <span className="ml-2 text-base font-normal text-muted">{language.level}</span>
        </li>
      ))}
    </ul>
  </article>
);

export default LanguagesCard;
