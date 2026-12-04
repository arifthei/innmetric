import type { Metadata } from "next";
import Link from "next/link";
import { TourismFlow } from "@/components/BusinessOverview";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageChrome";
import { Reveal } from "@/components/Reveal";
import { OVERVIEW } from "@/lib/overview";
import { breadcrumb, pageMetadata } from "@/lib/site";
import { t } from "@/lib/typeset";

export const metadata: Metadata = pageMetadata({
  title: "Proposed tourism programme | InnMetric",
  description:
    "A proposed voluntary, free hotel pilot to improve booking paths and review changes in selling costs and room revenue.",
  path: "/tourism-programme/",
});

const RESPONSIBILITIES = [
  {
    title: "Check what changed",
    body: "Hotels choose whether to join. InnMetric tests booking fixes and reports lower selling costs separately from additional room revenue. The Department reviews aggregate evidence.",
  },
  {
    title: "Agree who holds the fund",
    body: OVERVIEW.fundTerms,
  },
  {
    title: "Confirm the work",
    body: "Local suppliers could provide repairs, training or other approved services. Confirm completed work against the agreed scope before payment and retain the delivery and payment records.",
  },
];

export default function TourismProgrammePage() {
  return (
    <>
      <JsonLd data={breadcrumb("/tourism-programme/", "Tourism programme")} />
      <PageHero eyebrow={OVERVIEW.tourismLabel} title={OVERVIEW.question}>
        <p className="lede">
          {t(
            "InnMetric proposes a voluntary pilot to find and fix booking problems. The Department would introduce eligible hotels and review the evidence. It would not fund the pilot."
          )}
        </p>
      </PageHero>

      <section className="section wash">
        <div className="frame stack">
          <Reveal className="intro">
            <h2>{t("How the fund would pay for local work")}</h2>
            <p className="section-lead">{t(OVERVIEW.fundNote)}</p>
          </Reveal>
          <Reveal index={1}>
            <TourismFlow />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="frame stack">
          <Reveal>
            <ul className="rows">
              {RESPONSIBILITIES.map((item) => (
                <li className="pair" key={item.title}>
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.body)}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="intro" index={1}>
            <p>
              {t(OVERVIEW.paidService)}
            </p>
            <Link className="inline" href="/fujairah/">Read the Fujairah pilot proposal</Link>
          </Reveal>
        </div>
      </section>

      <section className="section dark">
        <div className="frame">
          <Reveal className="intro intro-center">
            <h2>{t("Discuss a tourism programme.")}</h2>
            <p className="section-lead">
              {t("Tell us which hotels and local services your department wants to support.")}
            </p>
            <div className="hero-actions">
              <a
                className="button lg"
                href="mailto:hello@innmetric.com?subject=Tourism%20programme"
              >
                Email hello@innmetric.com
              </a>
            </div>
            <nav className="hero-actions" aria-label="Explore hotel services">
              <Link className="button ghost" href="/services/">Hotel services</Link>
              <Link className="button ghost" href="/how-it-works/">How the hotel work runs</Link>
            </nav>
          </Reveal>
        </div>
      </section>
    </>
  );
}
