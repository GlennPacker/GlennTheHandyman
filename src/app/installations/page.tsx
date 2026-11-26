import { Gallery } from "@/components/gallery/Gallery";
import styles from "./page.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Installation Services in France | Glenn The Handyman',
  description: 'Professional installation services in France, including garden building assembly, pool installation, and other home improvement projects across Haute-Vienne, Creuse & Indre.',
}

const gallery = ['installations', 'pool', 'poly-tunnel'].map(i => ({
  src: `/installations/${i}.jpg`,
  alt: 'Installation'
}));

export default function Gardening() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.layout}>
          <div className={styles.contentLayout}>
            <div >
              <h1>Kit Assembly & Installations</h1>
              <h3>Assembly and Installation of Home and Garden Kits in Haute-Vienne, Creuse & Indre</h3>

              <p>Many home and garden products are supplied as kits that need assembling and installing before they can be used. From garden buildings and outdoor structures to furniture and other supplied equipment, putting everything together can take considerable time and often requires more than just following the instructions.</p>
              <p>I undertake kit assembly and installation for a range of home and garden products, helping with projects from smaller items to larger structures. Whether you've already purchased a kit or are planning to buy one and need help with the installation, I can discuss the work involved and arrange a visit where necessary.</p>

              <h2>Garden Buildings and Outdoor Structures</h2>
              <p>
                Garden buildings and outdoor structures often arrive in kit form with multiple components, fixings and detailed assembly instructions. Depending on the size and type of kit, installation can involve assembling the main structure, fitting panels, securing components and making sure everything is properly put together.
              </p>

              <p>I can help with the assembly of a range of outdoor structures, including:</p>
              <ul>
                <li>Garden sheds and storage buildings</li>
                <li>Summerhouses and garden rooms</li>
                <li>Gazebos and pergolas</li>
                <li>Poly-tunnels</li>
                <li>Porches and covered structures</li>
                <li>Pools</li>
                <li>Other supplied garden building kits</li>
              </ul>

              <p>
                The requirements vary considerably between products, so it's useful to know the make, model and size of the kit before arranging the work.
              </p>

              <h3>Swimming Pools and Pool Kits</h3>
              <p>
                Many above-ground swimming pools are supplied with everything needed for assembly, but setting them up can be a time-consuming job, particularly with larger models.
              </p>
              <p>
                I undertake assembly and installation of supplied swimming pool kits, including assembling the pool structure and fitting the components provided as part of the kit. The work required depends on the type of pool, its size and the installation instructions supplied by the manufacturer.
              </p>
              <p>
                If you've purchased a pool and need help putting it together, get in touch with the details and I'll be able to discuss what's involved.
              </p>


              <h2>Indoor Kit Assembly</h2>
              <p>
                Kit assembly isn't limited to the garden. I can also help with a variety of indoor items supplied for assembly, including furniture, storage units and other household products.
              </p>
              <p>
                This may include assembling flat-pack furniture, putting together supplied components, fitting items in place and completing the associated assembly work. If you've purchased something that needs putting together or installing and don't want to tackle it yourself, feel free to get in touch.
              </p>

              <h3>Kitchen and Bathroom Installations</h3>
              <p>Kitchen and bathroom installations can involve a considerable amount of work, from assembling and fitting units to installing the various components that make up the finished room. Whether it's a complete new kitchen, a bathroom renovation or replacing existing units, I can take care of the work from start to finish.</p>
              <p>This includes assembling and fitting kitchen and bathroom units, worktops, storage, fittings and other associated items as part of the installation. If you're planning a new kitchen or bathroom, or simply looking to replace or update what's already there, I can help with the project and take care of the work involved.</p>

              <h3>Preparing for Installation</h3>
              <p>Before arranging an installation, it's useful to have the kit details available. This helps establish the size of the job, the components involved and whether any additional preparation is needed before assembly can begin.</p>
              <p>If possible, send me:</p>
              <ul>
                <li>The make and model of the kit, or a link to the product</li>
                <li>The dimensions of the item or structure</li>
                <li>Photographs of the area where it will be installed</li>
                <li>Details of any preparation already completed</li>
                <li>Any specific requirements relating to the installation</li>
              </ul>

              <p>For larger outdoor structures, the location and ground conditions can be particularly important. Some kits may require a prepared base or other groundwork before assembly can begin.</p>

              <h2>Kit Installations for Second Homes</h2>
              <p>If you own a property in France but don't live here all year, arranging the assembly or installation of items you've purchased can be difficult when you're not on site.</p>
              <p>I can arrange to undertake installation work while you're away, keeping you informed of the arrangements and progress. Where appropriate, I can send photographs of the completed installation so you can see the finished work without needing to be present.</p>
              <p>This can be particularly useful when preparing a property for the summer, installing garden equipment or getting a holiday home ready for use.</p>

              <h2>Have a Kit That Needs Installing?</h2>
              <p>If you've purchased a kit that needs assembling or have something planned for your home or garden, get in touch. Send me the product details or a link along with a few photographs of the installation area, and I can take a look at what's involved and arrange a quote.</p>
              <p>I undertake kit assembly and installation throughout Haute-Vienne, Creuse and Indre.</p>
            </div>

            <div className={styles.beforeAndAfterGrid}>
              <div className={styles.beforeAndAfter}>
                <Gallery
                  gallery={gallery}
                  size={{ width: 200, height: 200 }}
                  vertical
                />
              </div>
            </div>
          </div>
          <Reviews filter="installations" />
        </div>
      </div>
    </main >
  );
}
