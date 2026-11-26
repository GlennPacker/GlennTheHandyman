import styles from "./weeding.module.css";
import Reviews from "@/components/reviews/Reviews";
import VideoComponent from "@/components/videoComponent/VideoComponent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Weeding Services in Haute-Vienne | Glenn the Handyman',
  description: 'Weeding services in Haute-Vienne, Creuse and Indre. Regular maintenance and overgrown weed control for homes and holiday properties.',
}

export default function Weeding() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div className={styles.videoDivLarge}>
            <VideoComponent
              width="300px"
              height="530px"
              video="54Jbah_d6UY"
            />
          </div>

          <div>
            <h1>Weeding Service</h1>

            <p>Weeds can quickly take over flower beds, borders, paths and other areas around your garden, particularly during the warmer months. Keeping on top of them helps maintain a tidy garden and gives your plants more room to grow.</p>

            <p>I provide practical weeding services throughout Haute-Vienne, Creuse and Indre, helping homeowners keep unwanted growth under control and their gardens looking cared for.</p>

            <h3>Garden Beds & Borders</h3>

            <p>Weeds growing amongst flowers, shrubs and other plants can be difficult to keep under control. I can remove unwanted growth from garden beds and borders, working around existing plants and taking care not to disturb them unnecessarily.</p>

            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/Weeding-Service-Before.png"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/Weeding-Service-After.png"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
              <img
                src="/gardening/Weeding-Service-Before-Garden.png"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/Weeding-Service-After-Garden.png"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
            </div>

            <h3>Paths, Patios & Gravel Areas</h3>

            <p>Weeds often find their way into paving joints, gravel driveways, paths and patio areas. I can remove unwanted growth from these areas to keep them tidier and easier to maintain.</p>
            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/weeding-patio-before.jpg"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weeding-patio-after.jpg"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
              <img
                src="/gardening/weeding-gravel-before.jpg"
                alt="Weeding Service (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weeding-gravel-after.jpg"
                className={styles.gardeningImage}
                alt="Weeding Service (after)"
              />
            </div>

            <h3>Weed Prevention & Suppression</h3>

            <p>Removing weeds is only part of the job. Where appropriate, laying weed-suppressing materials can help reduce future weed growth and make garden maintenance easier.</p>
            <p>I can prepare suitable areas and lay weed-control membranes, landscape fabric and other weed-suppressing materials beneath gravel, bark or decorative stone. These materials can be particularly useful in garden borders, pathways and areas where you want to limit ongoing maintenance.</p>

            <div className={styles.gardenImageContainer}>
              <img
                src="/gardening/weed-retardant-material-before.png"
                alt="Weed Prevention & Suppression (Before)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weed-retardant-material-preparation.png"
                className={styles.gardeningImage}
                alt="Weed Prevention & Suppression (prepare)"
              />
              <img
                src="/gardening/weed-retardant-material-laying.png"
                alt="Weed Prevention & Suppression (laying)"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/weed-retardant-material-after.png"
                className={styles.gardeningImage}
                alt="Weed Prevention & Suppression (after)"
              />
            </div>

            <h3>Keeping Weeds Under Control</h3>

            <p>Weeding is often easier to manage when tackled regularly rather than waiting until unwanted growth becomes established. I can help with one-off visits or occasional maintenance to keep weeds under control throughout the growing season.</p>

            <h3>Weeding for Holiday Homes & Second Homes</h3>

            <p>If you own a property in France but don't live here all year, weeds can quickly become a problem while you're away. I can help keep garden beds, borders and paths tidy between your visits, so you don't return to a garden that needs several days of attention.</p>

            <h3>Get in Touch</h3>

            <p>If your garden needs some attention, get in touch to discuss your weeding requirements. I can arrange a visit to see what's needed and provide an estimate for the work.</p>

            <p>Weeding services throughout Haute-Vienne, Creuse and Indre.</p>

          </div>
          <div className={styles.videoDivSmall}>
            <VideoComponent
              width="300px"
              height="530px"
              video="54Jbah_d6UY"
            />
          </div>
        </div>


        <Reviews filter="gardening" />
      </div>
    </main >
  );
}
