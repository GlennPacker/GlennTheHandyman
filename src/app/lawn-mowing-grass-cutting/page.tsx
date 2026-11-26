import VideoComponent from "@/components/videoComponent/VideoComponent";
import styles from "./mowing.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Lawn Mowing & Grass Cutting – Haute-Vienne, Creuse & Indre | Glenn The Handyman',
  description: 'Lawn mowing and grass cutting in Haute-Vienne, Creuse and Indre. Regular or occasional mowing for homes, holiday properties and rural gardens.',
}

export default function Mowing() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div className={styles.videoDivLarge}>
            <VideoComponent
              width="300px"
              height="530px"
              video="GWfy8MTiECk"
            />
          </div>

          <div>
            <h1>Lawn Mowing & Grass Cutting Service</h1>

            <h3>Lawn Mowing & Grass Cutting</h3>

            <p>Keeping grass under control can be a constant job during the growing season, particularly in the French countryside where lawns and grassy areas can grow quickly after rain.</p>

            <p>I provide lawn mowing and grass-cutting services throughout Haute-Vienne, Creuse and Indre, helping homeowners keep their gardens and outdoor spaces tidy and manageable. Whether it's a small lawn around the house or larger areas of grass around a rural property, I can help keep things under control.</p>

            <h3>Lawn Mowing & Regular Grass Cutting</h3>
            <p>I undertake lawn mowing and general grass cutting for properties of different sizes. This includes regular mowing during the growing season, occasional cuts and getting longer grass back under control.</p>

            <p>Whether you need a one-off visit or someone to look after the grass throughout the year, I can arrange a service to suit your property.</p>

            <div className={styles.gardenImageContainer}>

              <img
                src="/gardening/mowing-push.jpg"
                alt="Mowing in Creuse"
                className={styles.gardeningImage}
              />
              <img
                src="/gardening/mowing-ride-on.jpg"
                className={styles.gardeningImage}
                alt="Mowing Service in Haute-Vienne"
              />

              <img
                src="/gardening/lawn-mowing-indre.jpg"
                className={styles.gardeningImage}
                alt="Mowing Service in Indre"
              />

              <img
                src="/gardening/mowing.jpg"
                className={styles.gardeningImage}
                alt="Mowing"
              />
            </div>
            <h3>Larger Grassy Areas & Rough Cutting</h3>

            <p>Not every property has a neat lawn. Rural homes often have larger grassy areas, rough sections and awkward spaces that need a different approach to ordinary lawn mowing.</p>

            <p>I can tackle longer grass and areas that have become difficult to manage, using strimming where a conventional mower isn't suitable.</p>

            <h3>Lawn Maintenance for Holiday Homes &amp; Second Homes</h3>

            <p>If you own a property in France but live elsewhere for much of the year, keeping the grass cut can be difficult. During the warmer months, a lawn can quickly become overgrown between visits.</p>

            <p>I can arrange regular or occasional grass cutting while you're away, helping keep the outside of your property looking cared for and avoiding a major mowing job every time you arrive.</p>

            <h3>Get in Touch</h3>

            <p>If your lawn needs mowing or larger areas of grass need cutting, get in touch to discuss what you need.</p>

            <p>I cover Haute-Vienne, Creuse and Indre, providing lawn mowing and grass-cutting services for private homes, holiday properties and rural gardens.</p>

          </div>
          <div className={styles.videoDivSmall}>
            <VideoComponent
              width="300px"
              height="530px"
              video="GWfy8MTiECk"
            />
          </div>
        </div>


        <Reviews filter="gardening" />
      </div>
    </main >
  );
}
