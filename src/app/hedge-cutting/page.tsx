import VideoComponent from "@/components/videoComponent/VideoComponent";
import styles from "./hedge-cutting.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Hedge Cutting & Trimming in Haute-Vienne | Glenn the Handyman',
  description: 'Hedge cutting and trimming in Haute-Vienne, Creuse and Indre. Regular maintenance and overgrown hedge cutting for homes and holiday properties.',
}

export default function HedgeCutting() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div>
            <h1>Hedge Cutting Service</h1>

            <p>Hedges are a common feature of properties throughout the French countryside, providing boundaries, privacy and shelter. However, they can grow quickly during the warmer months and soon become difficult to manage.</p>

            <p>I provide hedge cutting and trimming services throughout Haute-Vienne, Creuse and Indre, helping homeowners keep their hedges under control and their gardens looking tidy.</p>

            <h2>Hedge Cutting & Maintenance</h2>

            <p>Whether you have a small garden hedge or longer boundaries around your property, I can help keep them maintained with regular cutting and trimming.</p>

            <p>Work includes:</p>

            <ul>
              <li>Cutting and trimming established hedges</li>
              <li>Reducing excessive growth</li>
              <li>Trimming sides and tops to keep a tidy shape</li>
              <li>Cutting back hedges encroaching on paths, driveways and access areas</li>
              <li>Clearing away hedge cuttings after the work</li>
            </ul>
            <div className={styles.gardenImageContainer}>

              <img
                src="/gardening/hedge-cutting-haute-vienne.png"
                alt="Hedge cutting in Haute-Vienne"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/hedge-cutting-creuse.png"
                className={styles.gardeningImage}
                alt="Hedge cutting in Creuse"
              />

              <img
                src="/gardening/hedge-cutting.png"
                className={styles.gardeningImage}
                alt="Hedge cutting Service"
              />

              <img
                src="/gardening/Hedge-Cutting-Indre.png"
                className={styles.gardeningImage}
                alt="Hedge cutting in Indre"
              />
            </div>

            <h2>Overgrown Hedges</h2>

            <p>If a hedge has been left for a while, it can quickly become overgrown, spreading into garden areas, blocking paths or restricting access.</p>

            <p>I can help bring neglected hedges back under control, cutting back excessive growth and making them easier to maintain. The amount of reduction possible will depend on the type and condition of the hedge.</p>

            <h2>Hedge Cutting for Holiday Homes & Second Properties</h2>

            <p>If you own a property in France but don't live here all year, keeping on top of hedge cutting can be difficult. Hedges don't stop growing when you're away, and a few months without attention can make a considerable difference.</p>

            <p>I can arrange occasional or regular visits to help keep your hedges under control, so you don't have to spend your time catching up on garden maintenance whenever you visit.</p>

            <h2>Hedge Cutting in Haute-Vienne, Creuse & Indre</h2>

            <p>I provide hedge cutting services for homeowners and holiday properties throughout the area. If your hedges need trimming, cutting back or bringing under control, get in touch to discuss the work.</p>

            <p><a href="/contact/">Contact Glenn the Handyman</a> to arrange a visit or request a quote.</p>

          </div>
        </div>


        <Reviews filter="gardening" />
      </div>
    </main >
  );
}
