import BadgeRow from "@/components/Credentials/BadgeRow";
import CertificationCard from "@/components/Credentials/CertificationCard";
import SectionLabel from "@/components/Common/SectionLabel";
import {
  credentials,
  CREDENTIALS_SECTION_INDEX,
  CREDENTIALS_SECTION_LABEL,
} from "@/components/Credentials/Credentials.constants";
import { splitCredentials } from "@/components/Credentials/Credentials.utils";

const Credentials = () => {
  const { certifications, badges } = splitCredentials(credentials);

  return (
    <section id="credentials" data-testid="credentials-section" className="pt-40">
      <SectionLabel index={CREDENTIALS_SECTION_INDEX} label={CREDENTIALS_SECTION_LABEL} />
      <h2 className="mt-4 max-w-4xl text-headline">Always in training.</h2>
      <p className="mt-6 max-w-2xl text-body text-muted">
        Showcasing my professional achievements and certifications.
      </p>

      <div className="mt-14 grid gap-x-16 gap-y-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-4">
          {certifications.map((credential, index) => (
            <CertificationCard key={credential.linkHref} credential={credential} position={index + 1} />
          ))}
        </div>

        <div>
          <p className="label-mono flex justify-between border-b border-line pb-3 text-faint">
            <span>AWS training badges</span>
            <span>{badges.length}</span>
          </p>
          <ol>
            {badges.map((credential, index) => (
              <BadgeRow
                key={credential.linkHref}
                credential={credential}
                order={index + 1}
                position={certifications.length + index + 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
