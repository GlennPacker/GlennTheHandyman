import LocalReviews from "@/components/localReveiws/localReviews";
import styles from "./hauteVienne.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Handyman & Gardening Services in <Link href="handyman-gardening-haute-vienne">Haute-Vienne (87)</Link> | Glenn The Handyman',
  description: 'Reliable handyman, gardening, hedge cutting, painting and holiday-home property maintenance across Haute-Vienne (Bessiness-Sur-Gartempe, Bellac, Le Dorat, Rancon).',
}

export default function HauteVienne() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <article>
          <header className={styles.hero}>
            <div className={styles.container}>
              <h1>Handyman, Painting, Mowing & Gardening Services in Haute-Vienne (87)</h1>
              <p>
                Based in <strong>Bersac-sur-Rivalier</strong> on the A20 corridor, I provide practical handyman, painting, mowing, gardening, and property maintenance services across the entire <strong>Haute-Vienne (87)</strong> department—from <strong>Limoges</strong>, <strong>Bellac</strong>, and <strong>Saint-Junien</strong> to <strong>Eymoutiers</strong> and <strong>Saint-Yrieix-la-Perche</strong>. Whether you live in Haute-Vienne year-round or own a holiday home that needs regular care between visits, I help keep your house, stonework, and grounds well-maintained and under control.
              </p>


              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/hauteVienne/gutters before.jpg"
                      alt="Gutters before service in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />

                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/hauteVienne/gutters after.jpg"
                      alt="Gutters after service in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Before and after work on a small building in Haute-Vienne (87)
                </figcaption>
              </figure>
            </div>
          </header>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Handyman, Painting, Mowing & Gardening Services in Haute-Vienne</h2>
              <ul className={styles.list}>
                <li><strong>Painting & Decorating:</strong> Interior painting for walls, ceilings, and woodwork, as well as exterior shutters, doors, fences, and outbuildings.</li>
                <li><strong>Lawn Mowing & Rough Grass Cutting:</strong> Regular mowing for domestic lawns as well as heavy strimming for larger meadows, orchards, and awkward slopes.</li>
                <li><strong>Gardening, Hedge Cutting & Clearance:</strong> Routine hedge trimming, major hedge reductions, weeding, pruning, and clearing brambles, ivy, and overgrown plots.</li>
                <li><strong>Kit Assembly & Outdoor Installations:</strong> Assembling and installing supplied sheds, summerhouses, pergolas, gazebos, porches, gates, fencing, and above-ground pools.</li>
                <li><strong>Gutter Cleaning & Exterior Upkeep:</strong> Clearing leaves, moss, and debris from gutters and downpipes, plus pressure washing patios and paths.</li>
                <li><strong>General Repairs & Déchetterie Runs:</strong> Everyday household fixes, fitting replacements, and clearing garages or garden waste to the local tip.</li>
              </ul>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/hauteVienne/water but project before.jpg"
                      alt="Water but project before in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />

                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/hauteVienne/water but project after.jpg"
                      alt="Water but project after in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Water butt project in Haute-Vienne (87)
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section}>
            <div className={`${styles.container} ${styles.splitLayout}`}>
              <div>
                <h2>Holiday Home & Second-Property Care</h2>
                <p>
                  If you live abroad or elsewhere in France, a few months away can leave lawns overgrown and gutters blocked. I arrange regular or pre-arrival visits across Haute-Vienne—with photo updates while you are away—so your property is ready to enjoy the moment you arrive.
                </p>
                <p>
                  <Link href="/secondHomePropertyMaintenance">Find out more about my second home property maintenance service</Link>, including how I can help look after your French property between visits.
                </p>
              </div>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/hauteVienne/garden before service.jpg"
                      alt="Garden before service in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />

                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/hauteVienne/garden after service.jpg"
                      alt="Garden after service in Haute-Vienne"
                      width={450}
                      height={450}
                      loading="eager"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Rough strimming and garden clearance in Haute-Vienne (87)
                </figcaption>
              </figure>
              {/* <figure className={styles.figure}>
                <img
                  src="/hauteVienne/weed retardent.jpg"
                  alt="Weed Suppression and Retardent Service in Haute-Vienne"
                  width={800}
                  height={450}
                  loading="lazy"
                />
              </figure> */}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Main Towns & Areas Covered in Haute-Vienne</h2>
              <p>
                Operating from the A20 corridor near <strong>Bessines-sur-Gartempe</strong>, I cover communities across all parts of Haute-Vienne:
              </p>
              <ul className={styles.areasList}>
                <li className={styles.areaNorth}>
                  <strong>Northern Haute-Vienne:</strong> Bessines-sur-Gartempe, Bellac, Châteauponsac, Magnac-Laval, Le Dorat, Lussac-les-Églises, Val-d&apos;Oire-et-Gartempe
                </li>
                <li className={styles.areaCentral}>
                  <strong>Central Haute-Vienne:</strong> Limoges, Panazol, Couzeix, Isle, Feytiat, Ambazac, Rilhac-Rancon, Aixe-sur-Vienne
                </li>
                <li className={styles.areaEast}>
                  <strong>Eastern Haute-Vienne:</strong> Saint-Léonard-de-Noblat, Eymoutiers, Châteauneuf-la-Forêt, Peyrat-le-Château, Saint-Priest-Taurion
                </li>
                <li className={styles.areaWest}>
                  <strong>Western Haute-Vienne:</strong> Saint-Junien, Rochechouart, Oradour-sur-Glane, Cussac, Saint-Mathieu
                </li>
                <li className={styles.areaSouth}>
                  <strong>Southern Haute-Vienne:</strong> Saint-Yrieix-la-Perche, Nexon, Pierre-Buffière, Chalus, Magnac-Bourg, Glanges
                </li>
              </ul>
              <p>
                <em>Also serving neighboring properties across the borders in <strong>Haute-Vienne (87)</strong>, <strong><Link href="creuse">Creuse (23)</Link></strong>, <strong><Link href="indre">Indre (36)</Link></strong> and <strong>Corrèze (19)</strong>.</em>
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <LocalReviews filter="Haute Vienne" show={8} />
          </section>

          <div className={styles.contactLinkBox}>
            <div className={styles.container}>
              <a href="/contact" className={styles.btn}>
                Request a Quote in Haute-Vienne
              </a>
            </div>
          </div>
        </article>
      </div>
    </main >
  );
}
