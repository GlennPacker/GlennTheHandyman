import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
// import VideoComponent from "@/components/videoComponent/VideoComponent";
import { headers } from 'next/headers';
import Link from "next/link";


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
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.contentLayout}>
          <div className={styles.layout}>
            <section>
              <h1>Stone & Lime Repointing</h1>

              <h2>Repointing Traditional Stone Walls</h2>

              <p>
                I provide stone and lime repointing services for traditional stone walls and properties. Whether repointing an entire wall or carrying out smaller areas of repair, I aim for a neat finish that works with the existing stonework.
              </p>

              <p>
                I also undertake stone wall repairs and patching, including damaged joints and areas where sections of pointing need attention.
              </p>
            </section>

            <section>
              <h2>Stone and Lime Repointing Services</h2>

              <p>
                I offer a range of repointing and stone wall repair services.
              </p>

              <h3>Stone Wall Repointing</h3>
              <p>
                Repointing traditional stone walls, from individual sections to larger areas of stonework.
              </p>

              <h3>Lime Repointing</h3>
              <p>
                Renewing existing joints using lime, with the appropriate materials selected for the stonework.
              </p>

              <h3>Stone Wall Repairs</h3>
              <p>
                Repairing damaged areas of stonework, including holes, missing sections and localised damage.
              </p>

              <h3>Pointing Repairs and Patching</h3>
              <p>
                Smaller repairs to existing pointing, filling gaps and addressing areas that need attention without necessarily repointing the entire wall.
              </p>
            </section>

            <section className="repointing-contact">
              <h2>Get in Touch About Repointing</h2>

              <p>
                If you are looking for someone to carry out stone repointing or wall repairs, get in touch to discuss your requirements.
              </p>

              <p>
                I can arrange to look at the work and provide a quote.
              </p>

              <p>
                <Link href="/contact">Contact Me</Link>
              </p>
              <p>
                Service restrictions apply in France due to local regulations. Please contact me to discuss your specific requirements and to arrange a consultation.
              </p>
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
