import VideoComponent from "@/components/videoComponent/VideoComponent";
import styles from "./gardening.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Gardening Services in France | Glenn The Handyman',
  description: 'Professional gardening services in France, including lawn mowing, weeding, pruning, and garden maintenance across Haute-Vienne, Creuse & Indre.',
}

export default function Gardening() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div>
            <h1>
              Gardening Services
            </h1>

            <p>Keeping a garden under control in the French countryside can take more time than expected. During the growing season, grass, hedges and vegetation can quickly get out of hand, particularly if a property is left unattended for periods of time.</p>

            <p>I provide practical gardening services throughout Haute-Vienne, Creuse and Indre, helping homeowners keep their gardens tidy, manageable and looking cared for. Whether you need occasional help or regular maintenance, I can take care of the jobs that need doing.</p>

            {/* <h3>Gardening Services Available</h3> */}

            <div className={styles.gardenServiceContainer}>
              <img src="/gardening/lawn-mowing.jpg" alt="Lawn mowing" height="125px" className={styles.gardeningServiceImage} />
              <div>
                <h3>Lawn Mowing & Grass Cutting</h3>
                <p>From small lawns to larger areas of grass, keeping things cut and manageable throughout the growing season.</p>
                <p><a href="/lawn-mowing-grass-cutting/">Find out more about lawn mowing</a></p>
              </div>

              <img src="/gardening/weeding.jpg" alt="Weeding  " height="125px" className={styles.gardeningServiceImage} />
              <div>
                <h3>Weeding</h3>
                <p>Removing weeds from garden beds, paths and other areas to keep things looking neat and tidy.</p>
                <p><a href="/weeding/">Find out more about weeding</a></p>
              </div>

              <img src="/gardening/pruning.jpg" alt="Pruning" height="125px" className={styles.gardeningServiceImage} />
              <div>
                <h3>Pruning & Cutting Back</h3>
                <p>General pruning and cutting back of shrubs, bushes and unwanted growth.</p>
                {/* <p><a href="/pruning/">Find out more about pruning</a></p> */}
              </div>

              <img src="/gardening/hedge-cutting.png" alt="Hedge Cutting" height="125px" className={styles.gardeningServiceImage} />
              <div>
                <h3>Hedge Cutting</h3>
                <p>Cutting back and maintaining hedges to keep boundaries, paths and garden areas tidy.</p>
                <p><a href="/hedge-cutting/">Find out more about hedge cutting</a></p>
              </div>

              <img src="/gardening/strimming.jpg" alt="Strimming & Garden Clearance" height="125px" className={styles.gardeningServiceImage} />
              <div>
                <h3>Strimming & Garden Clearance</h3>
                <p>Tackling long grass, brambles and overgrown areas around gardens and properties.</p>
                <p><a href="/strimming/">Find out more about garden clearance</a></p>
              </div>
            </div>

            <h3>Gardening for Holiday Homes & Second Homes</h3>

            <p>If you own a property in France but don't live here all year, keeping the garden under control can be difficult. Regular attention can prevent things becoming overgrown and means you don't have to spend your time catching up on garden work whenever you arrive.</p>

            <p>I can help with occasional visits or ongoing garden maintenance, depending on what your property needs.</p>

            <h3>Get in Touch</h3>

            <p>If your garden needs some attention, get in touch to discuss the work. I'm happy to arrange a visit and take a look at what's needed.</p>

            <p>Gardening services throughout Haute-Vienne, Creuse and Indre.</p>



            <div className={`${styles.gardenImageContainer} ${styles.extraRow2}`}>
              <img
                src={`/gardening/garden 3.jpg`}
                alt={`Glenn The Handyman - gardening`}
                className={styles.gardeningImage}
                width="230px;"
              />
              <img
                src={`/gardening/garden 6.jpg`}
                alt={`Glenn The Handyman - gardening`}
                className={styles.gardeningImage}
                width="230px;"
              />
            </div>

            <div className={`${styles.gardenImageContainer} ${styles.extraRow}`}>
              {[...Array(3)].map((x, i) =>
                <img
                  key={`${i}`}
                  src={`/gardening/garden ${i + 4}.jpg`}
                  alt="Glenn The Handyman - gardening"
                  className={styles.gardeningImage}
                  width="230px;"
                />
              )}
            </div>

          </div>
          {/* <div className={styles.videoDiv}>
            <VideoComponent
              width="400px"
              height="700px"
              video="DgqMrdJkj9s"
            />
          </div> */}
        </div>
        <div className={styles.gardenImageContainer}>
          {[...Array(6)].map((x, i) =>
            <img
              key={`${i}(2)`}
              src={`/gardening/garden ${i + 1}.jpg`}
              alt={`Glenn The Handyman - gardening`}
              className={styles.gardeningImage}
              width="230px;"
            />
          )}
        </div>

        <Reviews filter="gardening" />
      </div>
    </main >
  );
}
