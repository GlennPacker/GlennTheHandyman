import Link from "next/link";
import styles from "./page.module.css";
import { headers } from 'next/headers';

const services = [{
  href: 'gardening',
  src: `/gardening/garden 2.jpg`,
  alt: 'gardening',
  title: 'Gardening',
  availableFrance: true,
}, {
  href: '',
  src: `/gates/gates category.jpg`,
  alt: 'custom made gates',
  title: 'Gates',
  availableFrance: true,
}, {
  href: 'gutters',
  src: `/gutters/gutters category.jpg`,
  alt: 'gutter cleaning and repairs',
  title: 'Gutters'
},
{
  href: 'repointing',
  src: `/repointing/repointing category.jpg`,
  alt: 'repointing',
  title: 'Repointing',
  availableFrance: false,
}, {
  href: 'lawn-mowing-grass-cutting',
  src: '/gardening/lawn-mowing.jpg',
  alt: 'mowing',
  title: 'Mowing and Grass Cutting',
  availableFrance: true,
},
{
  href: 'installations',
  src: `/installations/pool.jpg`,
  alt: 'kit and flatpack installations',
  title: 'Installations',
  availableFrance: true
},
{
  href: 'pressure-wash',
  src: `/pressure-wash/pressure wash category.jpg`,
  alt: 'pressure wash',
  title: 'Pressure Wash',
  availableFrance: true
}, {
  href: '',
  src: `/repairs/repairs.jpg`,
  alt: 'repairs',
  title: 'Repairs',
  availableFrance: true
},
{
  href: 'strimming',
  src: `/strimming/strimming category.jpg`,
  alt: 'strimming',
  title: 'Strimming',
  availableFrance: true
}, {
  href: '',
  src: `/studwalls/studwall.jpg`,
  alt: 'stud walls',
  title: 'Stud walls',
  availableFrance: false
}, {
  href: 'weeding',
  src: `/gardening/weed-retardant and weeding.jpg`,
  alt: 'weeding',
  title: 'Weeds and Prevention',
  availableFrance: false
},
{
  href: '',
  src: `/dechetterie/déchèterie.jpg`,
  alt: 'Déchèterie',
  title: 'Tip Runs',
  availableFrance: true
}];

export default function Services() {
  const headersList = headers();

  const unavaialbleFrance = headersList.get('host')!.includes('vueduvallon');
  const servicesFiltered = unavaialbleFrance ? services.filter(s => s.availableFrance) : services;

  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <h1>More Handyman Services</h1>
          <h3>A range of practical home improvement, repair and maintenance services across Haute-Vienne, Creuse & Indre</h3>

          <div>
            <p>
              I undertake a wide range of work around the home and garden, from general repairs and maintenance to installations, renovations and larger improvement projects.
            </p>
            <p>
              Whether you have something that needs repairing, installing or improving, I can help with a variety of projects, from smaller jobs to more involved work.
            </p>
          </div>
          <div className={styles.serviceGrid}>
            {
              servicesFiltered.map(({ href, src, alt, title }) => {
                return href ?
                  (
                    <a
                      key={title}
                      className={styles.cta}
                      href={`/${href}`}
                    >
                      <img
                        src={src}
                        alt={alt}
                        width="230px;"
                        height="240px"
                      />
                      <div>
                        {title}
                      </div>
                    </a>
                  )
                  :
                  <div
                    className={styles.cta}
                    key={title}
                  >
                    <img
                      src={src}
                      alt={alt}
                      width="230px;"
                      height="240px"
                    />
                    <div>
                      {title}
                    </div>
                  </div>
              })
            }
          </div>

          <div className={styles.caption}>
            Not all services are available in France due to the French Rules.
          </div>

          <div>
            <h3>Additional Services</h3>
            <h4>Kit Assembly and Installation</h4>
            <p>
              Assembly and installation of supplied kits for the home and garden, including sheds, summerhouses, gazebos, pergolas, porches and swimming pools. I can help with putting the components together and getting everything installed correctly.
            </p>
            <p>
              <Link href="/installations">Find out more about kit assembly and installation.</Link>
            </p>

            <h4>Repointing and Stonework</h4>
            <p>
              Repairing worn, loose or damaged mortar in traditional stone walls, along with localised masonry repairs and patching. I work with traditional stone properties, using suitable lime mortar and materials appropriate to the existing stonework.
            </p>
            <p>
              <Link href="/repointing">Find out more about repointing and stonework.</Link>
            </p>

            <h4>General Repairs and Home Improvements</h4>
            <p>
              From fixing damaged items and replacing fittings to tackling those jobs that have been waiting to get done, I undertake a variety of general repairs and improvements around the home.
            </p>

            <h4>Painting and Decorating</h4>
            <p>
              Interior painting of walls, ceilings and woodwork, including preparation, filling, sanding and painting. Whether you're refreshing a room or decorating a larger area, I can help with the work from preparation through to completion.
            </p>
            <p>
              <Link href="/painting">Find out more about painting and decorating.</Link>
            </p>

            <h4>Gutter Cleaning, Repairs</h4>
            <p>
              Cleaning gutters and removing accumulated leaves, moss and other debris, as well as dealing with leaking joints, damaged sections and general guttering repairs.
            </p>
            <p>
              <Link href="/gutters">Find out more about gutter cleaning, repairs and installation.</Link>
            </p>

            <h4>Plasterboarding and Suspended Ceilings</h4>
            <p>
              Plasterboard installation for walls and ceilings, including suspended ceiling systems. Suitable for renovations, room improvements and converting existing spaces.
            </p>


            <h2>Need Help With a Job Around Your Property?</h2>

            <p>
              If you have a repair, improvement or installation project in mind, get in touch and tell me what you need done. I'm happy to discuss the work and arrange a visit where necessary to assess the job.
            </p>

            <p>
              <Link href="/contact">Contact Glenn The Handyman to discuss your requirements or request a quote.</Link>
            </p>


          </div>
        </div>
      </div>
    </main >
  );
}
