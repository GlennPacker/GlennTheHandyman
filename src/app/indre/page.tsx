import LocalReviews from "@/components/localReveiws/localReviews";
import styles from "./indre.module.css";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Handyman, Mowing & Gardening in Indre (36) | Glenn The Handyman',
  description: 'Practical handyman, painting, lawn mowing, gardening, and holiday-home maintenance in southern Indre (36), including Argenton-sur-Creuse, Saint-Benoît-du-Sault, Éguzon-Chantôme, and Aigurande.',
}

export default function Indre() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <article>
          <header className={styles.hero}>
            <div className={styles.container}>
              <h1>Handyman, Painting, Mowing & Gardening Services in Indre (36)</h1>
              <p>
                With direct access north up the <strong>A20 motorway</strong> from near <strong>Bessines-sur-Gartempe</strong>, I provide practical handyman, painting, mowing, gardening, and property maintenance services across southern <strong>Indre (36)</strong>—from <strong>Saint-Benoît-du-Sault</strong>, <strong>Éguzon-Chantôme</strong>, and <strong>Argenton-sur-Creuse</strong> to <strong>Saint-Gaultier</strong>, <strong>Chaillac</strong>, and <strong>Aigurande</strong>. Whether you live in Indre year-round or own a country cottage or holiday home that needs reliable care between visits, I help keep your house, and grounds well-maintained and under control.
              </p>
              <figure className={styles.figure}>
                <img
                  src="/indre/weed suppression.jpg"
                  alt="Weed Suppression and Maintenance in Indre (36)"
                  width={800}
                  height={450}
                  loading="lazy"
                />
                <figcaption className={styles.figcaption}>
                  Weed Suppression and Maintenance in Indre (36)
                </figcaption>
              </figure>
            </div>
          </header>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Handyman, Painting, Mowing & Gardening Services in Indre</h2>
              <ul className={styles.list}>
                <li><strong>Painting & Decorating:</strong> Interior painting for walls, ceilings, and woodwork, as well as exterior shutters, doors, fences, and outbuildings.</li>
                <li><strong>Lawn Mowing & Rough Grass Cutting:</strong> Regular mowing for domestic lawns as well as heavy strimming for larger meadows, orchards, and awkward slopes.</li>
                <li><strong>Gardening, Hedge Cutting & Clearance:</strong> Routine hedge trimming, major hedge reductions, weeding, pruning, and clearing brambles, ivy, and overgrown plots.</li>
                <li><strong>Kit Assembly & Outdoor Installations:</strong> Assembling and installing supplied sheds, summerhouses, pergolas, gazebos, porches, gates, fencing, and above-ground pools.</li>
                <li><strong>Gutter Cleaning & Exterior Upkeep:</strong> Clearing leaves, moss, and debris from gutters and downpipes, plus pressure washing patios and paths.</li>
              </ul>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/indre/stairs before pressure wash.jpg"
                      alt="Pressure wash before service in Indre (36)"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/indre/stairs after pressure wash.jpg"
                      alt="Pressure wash after service in Indre (36)"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Before and after results for a pressure wash in Indre (36)
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Holiday Home & Second-Property Care</h2>
              <p>
                If you live abroad or elsewhere in France, a few months away can leave rural Indre lawns overgrown and gutters blocked. I arrange regular or pre-arrival visits across southern Indre—with photo updates while you are away—so your property is ready to enjoy the moment you arrive.
              </p>
              <p>
                <Link href="/secondHomePropertyMaintenance">Find out more about my second home property maintenance service</Link>, including how I can help look after your French property between visits.
              </p>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/Indre/second home owner garden before.jpg"
                      alt="Holiday home before regular gardening and maintenance in Indre"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/Indre/second home owner garden after.jpg"
                      alt="Holiday home after regular gardening and maintenance in Indre"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Before and after second-property gardening and maintenance in Indre (36)
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Main Towns & Areas Covered in Indre</h2>
              <p>
                Operating from the A20 corridor near <strong>Bessines-sur-Gartempe</strong>, I cover communities across southern Indre:
              </p>
              <ul className={styles.areasList}>
                <li className={styles.areaNorth}>
                  <strong>Northern Reach (A20 Corridor):</strong> Velles, Luant, Lothiers, Tendu, Mosnay
                </li>
                <li className={styles.areaCentral}>
                  <strong>Central & Creuse Valley:</strong> Argenton-sur-Creuse, Saint-Marcel, Le Pêchereau, Celon, Saint-Gaultier
                </li>
                <li className={styles.areaEast}>
                  <strong>Eastern Reach (Boischaut Sud):</strong> Aigurande, Orsennes, Pommiers, Badecon-le-Pin, Maillet
                </li>
                <li className={styles.areaWest}>
                  <strong>Western Reach (Brenne Edge):</strong> Chaillac, Lignac, Prissac, Tilly, Dunet
                </li>
                <li className={styles.areaSouth}>
                  <strong>Southern Indre (Closest to Base):</strong> Saint-Benoît-du-Sault, Éguzon-Chantôme, Parnac, Cuzion, Gargilesse-Dampierre, Vigoux
                </li>
              </ul>
              <p>
                <em>Also serving neighboring properties across the borders in <strong><Link href="handyman-gardening-haute-vienne">Haute-Vienne (87)</Link></strong>, <strong><Link href="creuse">Creuse (23)</Link></strong> and <strong>Corrèze (19)</strong>.</em>
              </p>
            </div>
          </section>

          {/* <section className={styles.section}>
            <LocalReviews filter="Indre" show={8} />
          </section> */}

          <div className={styles.contactLinkBox}>
            <div className={styles.container}>
              <a href="/contact" className={styles.btn}>
                Request a Quote in Indre
              </a>
            </div>
          </div>
        </article>
      </div>
    </main >
  );
}
