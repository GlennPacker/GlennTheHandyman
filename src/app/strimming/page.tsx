import VideoComponent from "@/components/videoComponent/VideoComponent";
import styles from "./page.module.css";
import { BeforeAndAfter } from "@/components/beforeAndAfter/BeforeAndAfter";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

const beforeAndAfters = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => (
  [
    {
      src: `/strimming/${i} before.jpg`,
      alt: 'before strimming'
    },
    {
      src: `/strimming/${i} after.jpg`,
      alt: 'after strimming'
    }
  ]
))

export const metadata: Metadata = {
  title: 'Strimming Services in France | Glenn The Handyman',
  description: 'Professional strimming services in France, including garden clearance and overgrown vegetation removal across Haute-Vienne, Creuse & Indre.',
}

export default function PropertyServices() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={`${styles.contentLayout} mx-auto`}>
          <div className={styles.layout}>
            <div className={styles.videoParaLayout}>
              <div>
                <h1>Land Clearance & Overgrown Gardens</h1>
                <h3>Garden clearance and rough strimming in Haute-Vienne, Creuse & Indre</h3>
                <p>
                  Gardens and areas of land can quickly become overgrown when left unattended, particularly during the growing season. Thick grass, weeds, brambles and unwanted vegetation can make parts of a property difficult to access and increasingly difficult to maintain.
                </p>
                <p>
                  I undertake garden clearance and rough strimming for properties that need attention, whether it's a small garden that has got out of hand, an overgrown area around a house, or a larger plot of land that needs cutting back. The work can be carried out as a one-off clearance or as part of ongoing maintenance to help keep things under control.
                </p>

                <h3>
                  Rough Strimming
                </h3>

                <p>
                  For areas that have become too overgrown for a regular strimmer or mower, rough strimming can be used to cut back thick grass, weeds and unwanted vegetation. This is particularly useful for gardens that haven't been maintained for some time, along property boundaries, around trees or in areas that are difficult to access.
                </p>

              </div>
              <div className={styles.videoContainer}>
                <VideoComponent
                  width="400px"
                  height="400px"
                  video="BCo7dPPF51Q"
                />
              </div>
            </div>
            <div>
              <h3>
                Rough Strimming and Cutting Back Overgrown Areas
              </h3>
              <p>
                Rough strimming is particularly useful for areas where grass and vegetation have grown too long for normal mowing. It allows thick grass, weeds and unwanted growth to be cut back in areas that may not have been maintained for some time.
              </p>
              <p>
                This can include gardens that have become overgrown, areas around trees, property boundaries, uneven ground and parts of a plot that are difficult to access with a conventional lawn mower. Depending on the condition of the area, the work may involve cutting back several layers of growth to make the ground more accessible and manageable.
              </p>
              <p>
                Rough strimming can also be useful for keeping larger areas under control throughout the year, preventing vegetation from becoming excessively overgrown and making future maintenance easier.
              </p>

              <h3>Clearing Overgrown Gardens</h3>
              <p>
                An overgrown garden can be difficult to know where to start with, particularly when grass, weeds, brambles and other vegetation have been left to grow for several months or even years.
              </p>
              <p>
                I can help clear back neglected areas, cut down unwanted growth and make gardens easier to access and maintain. This may involve working through sections of the garden, cutting back vegetation around existing features, clearing paths or opening up areas that have become covered in growth.
              </p>
              <p>
                Every garden is different, so the work required will depend on how overgrown it has become, the type of vegetation and what you want to achieve. Some gardens may simply need cutting back, while others require more substantial clearance before regular maintenance can begin.
              </p>

              <h3>What Can Be Cleared?</h3>
              <ul>
                <li>Overgrown grass and weeds</li>
                <li>Thick shrubs and small trees</li>
                <li>Brambles and invasive species</li>
                <li>Debris and unwanted vegetation</li>
                <li>Unmanaged garden spaces</li>
              </ul>

              <h3>Get in Touch</h3>
              <p>
                If you have an overgrown garden or land that needs clearing, get in touch and tell me a little about the work involved. Photographs are useful for an initial assessment, and I can arrange a visit to look at the area and discuss what's needed.
              </p>

            </div>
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

        <Reviews filter="strimming" />
      </div>
    </main >
  );
}
