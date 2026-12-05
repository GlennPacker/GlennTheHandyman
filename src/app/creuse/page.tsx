import LocalReviews from "@/components/localReveiws/localReviews";
import styles from "./creuse.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Handyman & Gardening Services in Creuse (23) | Glenn The Handyman',
  description: 'Reliable handyman, gardening, hedge cutting, painting and holiday-home property maintenance across Creuse (Bessiness-Sur-Gartempe, Bellac, Le Dorat, Rancon).',
}

export default function Creuse() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <article>
          <header className={styles.hero}>
            <div className={styles.container}>
              <h1>Handyman, Painting, Mowing & Gardening Services in Creuse (23)</h1>
              <p>
                Based just across the departmental border in <strong>Bersac-sur-Rivalier</strong> and the N145/A20 corridor, I provide practical handyman, painting, mowing, gardening, and property maintenance services across <strong>Creuse (23)</strong>—from <strong>La Souterraine</strong>, <strong>Guéret</strong>, and <strong>Dun-le-Palestel</strong> to <strong>Bourganeuf</strong> and <strong>Bénévent-l'Abbaye</strong>. Whether you live in Creuse year-round or own a stone cottage or holiday home that needs reliable care between visits, I help keep your house, stonework, and grounds well-maintained and under control.
              </p>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/creuse/barn work before.jpg"
                      alt="Barn work in Cruse before"
                      width={600}
                      height={360}
                      loading="eager"
                    />
                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/creuse/barn work after.jpg"
                      alt="Barn work in Cruse after"
                      width={600}
                      height={360}
                      loading="eager"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Barn Work in Creuse (23)
                </figcaption>
              </figure>
            </div>
          </header>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Handyman, Painting, Mowing & Gardening Services in Creuse</h2>
              <ul className={styles.list}>
                <li><strong>Painting & Decorating:</strong> Interior painting for walls, ceilings, and woodwork, as well as exterior shutters, doors, fences, and outbuildings.</li>
                <li><strong>Lawn Mowing & Rough Grass Cutting:</strong> Regular mowing for domestic lawns as well as heavy strimming for larger meadows, orchards, and awkward slopes.</li>
                <li><strong>Gardening, Hedge Cutting & Clearance:</strong> Routine hedge trimming, major hedge reductions, weeding, pruning, and clearing brambles, ivy, and overgrown plots.</li>
                <li><strong>Kit Assembly & Outdoor Installations:</strong> Assembling and installing supplied sheds, summerhouses, pergolas, gazebos, porches, gates, fencing, and above-ground pools.</li>
                <li><strong>Gutter Cleaning & Exterior Upkeep:</strong> Clearing leaves, moss, and debris from gutters and downpipes, plus pressure washing patios and paths.</li>
                <li><strong>General Repairs & Déchetterie Runs:</strong> Everyday household fixes, fitting replacements, and clearing garages or garden waste to the local tip.</li>
              </ul>
              <figure className={styles.figure}>
                <img
                  src="/creuse/floorboards.jpg"
                  alt="Floorboards in Creuse"
                  width={800}
                  height={450}
                  loading="lazy"
                />
                <figcaption className={styles.figcaption}>
                  Renovation work in Creuse (23)
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Holiday Home & Second-Property Care</h2>
              <p>
                If you live abroad or elsewhere in France, a few months away can leave rural Creuse lawns overgrown and gutters blocked. I arrange regular or pre-arrival visits across Creuse—with photo updates while you are away—so your property is ready to enjoy the moment you arrive.
              </p>
              <p>
                <Link href="/secondHomePropertyMaintenance">Find out more about my second home property maintenance service</Link>, including how I can help look after your French property between visits.
              </p>
              <figure className={styles.figure}>
                <div className={styles.beforeAfterPair}>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>Before</span>
                    <img
                      src="/creuse/deep clean before.jpg"
                      alt="Pressure washing and deep cleaning before service in Creuse"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.comparisonItem}>
                    <span className={styles.comparisonLabel}>After</span>
                    <img
                      src="/creuse/deep clean after.jpg"
                      alt="Completed pressure washing and deep cleaning in Creuse"
                      width={600}
                      height={360}
                      loading="lazy"
                    />
                  </div>
                </div>
                <figcaption className={styles.figcaption}>
                  Before and after results across painting, mowing, gardening, and stonework
                </figcaption>
              </figure>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.container}>
              <h2>Main Towns & Areas Covered in Creuse</h2>
              <p>
                Operating from the border near <strong>Bessines-sur-Gartempe</strong> with direct access along the <strong>N145</strong>, I cover communities across western, central, and surrounding Creuse:
              </p>
              <ul className={styles.areasList}>
                <li className={styles.areaNorth}>
                  <strong>Northern Creuse:</strong> Dun-le-Palestel, Bonnat, Genouillac, Châtelus-Malvaleix, Fresselines, Crozant, Saint-Sébastien
                </li>
                <li className={styles.areaCentral}>
                  <strong>Central Creuse:</strong> Guéret, Saint-Vaury, Sainte-Feyre, Ajain, Ahun, Saint-Sulpice-les-Champs
                </li>
                <li className={styles.areaEast}>
                  <strong>Eastern Creuse (N145 Corridor):</strong> Parsac, Jarnages, Cressat, Chénérailles, Pionnat
                </li>
                <li className={styles.areaWest}>
                  <strong>Western Creuse:</strong> La Souterraine, Saint-Agnant-de-Versillat, Noth, Le Grand-Bourg, Bénévent-l'Abbaye, Marsac, Fursac
                </li>
                <li className={styles.areaSouth}>
                  <strong>Southern Creuse:</strong> Bourganeuf, Pontarion, Sardent, Châtelus-le-Marcheix, Bosmoreau-les-Mines
                </li>
              </ul>
              <p>
                <em>Also serving neighboring properties across the borders in <strong><Link href="handyman-gardening-haute-vienne">Haute-Vienne (87)</Link></strong>, <strong><Link href="indre">Indre (36)</Link></strong> and <strong>Corrèze (19)</strong>.</em>
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <LocalReviews filter="Creuse" show={8} />
          </section>

          <div className={styles.contactLinkBox}>
            <div className={styles.container}>
              <a href="/contact" className={styles.btn}>
                Request a Quote in Creuse
              </a>
            </div>
          </div>
        </article>
      </div>
    </main >
  );
}
