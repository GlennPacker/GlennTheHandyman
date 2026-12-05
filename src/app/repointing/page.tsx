import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
// import VideoComponent from "@/components/videoComponent/VideoComponent";
import { headers } from 'next/headers';
import Link from "next/link";
import { jsonLd } from './json-ld';

const beforeAndAfters = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
  [
    {
      src: `/repointing/${i} before.jpg`,
      alt: 'before repointing'
    },
    {
      src: `/repointing/${i} after.jpg`,
      alt: 'after repointing'
    }
  ]
))

export const metadata: Metadata = {
  title: 'Stone & Lime Repointing | Glenn The Handyman',
  description: 'Professional repointing services, including stone and lime repointing.',
}

export default function Repointing() {
  const headersList = headers();

  if (headersList.get('host')!.includes('vueduvallon')) return '';

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.contentLayout}>
          <div className={styles.layout}>
            <section className={styles.repointingHero}>
              <h1>Stone & Lime Repointing</h1>
              <h2>Repointing Traditional Stone Walls</h2>
              <p>
                I provide stone and lime repointing services for traditional stone walls and properties. Whether repointing an entire wall or carrying out smaller areas of repair, I aim for a neat, sympathetic finish that works with the existing stonework. I also undertake stone wall repairs and patching for damaged joints and worn sections.
              </p>
            </section>

            <section className={styles.repointingServices} aria-labelledby="services-heading">
              <h2 id="services-heading">Stone and Lime Repointing Services</h2>
              <p className={styles.sectionIntro}>
                Practical repointing and stonework repair options tailored to the condition of your walls.
              </p>

              <div className={styles.servicesGrid}>
                <article className={styles.serviceCard}>
                  <h3>Stone Wall Repointing</h3>
                  <p>
                    Full or large-section repointing for traditional stone walls, renewing weathered mortar for a clean, durable, and consistent finish.
                  </p>
                </article>

                <article className={styles.serviceCard}>
                  <h3>Lime Repointing</h3>
                  <p>
                    Sympathetic joint renewal using lime mortar selected to suit older stonework and blend naturally with the existing wall.
                  </p>
                </article>

                <article className={styles.serviceCard}>
                  <h3>Stone Wall Repairs</h3>
                  <p>
                    Restoring damaged areas of stonework, including holes, missing stones, and localized surface wear.
                  </p>
                </article>

                <article className={styles.serviceCard}>
                  <h3>Pointing Repairs and Patching</h3>
                  <p>
                    Targeted repairs to failing joints and gaps—ideal when isolated areas need attention without repointing the entire wall.
                  </p>
                </article>
              </div>
            </section>

            <section className={styles.repointingCta} aria-labelledby="cta-heading">
              <h2 id="cta-heading">Get in Touch About Repointing</h2>
              <p>
                If you are looking for someone to carry out stone repointing or wall repairs, get in touch to discuss your requirements. I can arrange to look at the work and provide a quote.
              </p>
              <p>
                <Link href="/contact" className={styles.btnPrimary}>
                  Contact Me
                </Link>
              </p>
              <p className={styles.regulatoryNote}>
                Service restrictions apply in France due to local regulations. Please contact me to discuss your specific requirements and to arrange a consultation.
              </p>
            </section>

            <section className={styles.repointingFaq} aria-labelledby="faq-heading">
              <h2 id="faq-heading">Frequently Asked Questions</h2>

              <div className={styles.faqList}>
                <details className={styles.faqItem} open>
                  <summary>Do I need full repointing or just pointing repairs and patching?</summary>
                  <p>
                    If only certain joints are crumbling or worn, targeted pointing repairs and patching can address problem areas without repointing the entire wall. Full or larger-section repointing makes more sense when mortar across a wall or panel is widely deteriorated.
                  </p>
                </details>

                <details className={styles.faqItem}>
                  <summary>Why use lime for repointing traditional stone walls?</summary>
                  <p>
                    Lime is suited to traditional stonework because it works sympathetically with older stone and joints rather than creating a rigid, mismatched finish. Materials are chosen to fit the existing stonework.
                  </p>
                </details>

                <details className={styles.faqItem}>
                  <summary>Can you repair damaged stones and gaps as well as repointing?</summary>
                  <p>
                    Yes. Alongside repointing, damaged stonework—including holes, missing sections, and localized wear—can be repaired so the wall looks neat and cohesive.
                  </p>
                </details>

                <details className={styles.faqItem}>
                  <summary>Can you work on a property if I am not there in person?</summary>
                  <p>
                    Yes. As noted in client feedback, before-and-after photos can be shared so you can see progress even when you are away from the property.
                  </p>
                </details>

                <details className={styles.faqItem}>
                  <summary>How do I get started or ask about a specific wall?</summary>
                  <p>
                    Get in touch by phone, email, or the <Link href="/contact">contact page</Link> to discuss what you need done and arrange to look at the work and provide a quote.
                  </p>
                </details>
              </div>
            </section>
          </div>

          <div className={styles.beforeAndAfterGrid}>
            {
              beforeAndAfters.map(([before, after], index) =>
                <div
                  key={`before-and-after-${index}`}
                  className={styles.beforeAndAfter} >
                  <BeforeAndAfter
                    before={before}
                    after={after}
                    size={{
                      width: 200,
                      height: 200
                    }}
                  />
                </div>
              )
            }
          </div>
        </div>

        <Reviews filter="repointing" />
      </div>
    </main >
  );
}
