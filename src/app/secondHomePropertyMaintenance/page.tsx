import VideoComponent from "@/components/videoComponent/VideoComponent";
import styles from "./gardening.module.css";
import Reviews from "@/components/reviews/Reviews";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Second Home Property Maintenance in France | Glenn The Handyman',
  description: 'Own a second home in France? English-speaking help with gardening, repairs, clearance and property maintenance across Haute-Vienne, Creuse & Indre.',
}

export default function SecondHome() {
  return (
    <main>
      <div className={`${styles.pageLayout} mx-auto`}>
        <div className={styles.contentLayout}>
          <h1>Second Home Property Maintenance in France</h1>

          <div className={styles.twoColumnLayout}>
            <div>
              <h2>Looking after your home when you're not here</h2>
              <p>
                Owning a second home in France often means there is a list of jobs
                waiting every time you arrive. Gardens need attention, repairs need
                doing and projects that you planned to tackle on your last visit
                somehow get put off until the next one.
              </p>


              <p>
                If you only spend part of the year at your property, keeping on top
                of everything can be difficult. Glenn The Handyman provides practical
                help with property maintenance, repairs, gardening and home
                improvements across Haute-Vienne, Creuse and Indre, helping you keep
                your property in good order throughout the year.
              </p>

              <h2>Property maintenance while you're away</h2>

              <p>
                Not every job needs to wait until you're back in France. Work can
                often be arranged while you're away, whether it's cutting back an
                overgrown garden, carrying out repairs, dealing with general
                maintenance or getting started on a larger project.
              </p>

              <p>
                Where appropriate, photos can be provided of completed work so you
                can see what's been done without needing to be at the property.
              </p>
            </div>
            <img src="/second-home-gardening.jpg" alt="Second home gardening" height="310" />
          </div>


          <div className={styles.twoColumnLayout}>
            <img src="contact.png" alt="Contact Glenn The Handyman" height="420" />
            <div>
              <h2>A range of jobs, one point of contact</h2>

              <p>
                Finding someone to deal with the various jobs around a French
                property can be time-consuming, particularly when you're only here
                for a few weeks at a time. I undertake a wide range of work, meaning
                you may not need to arrange several different people to get your
                property back in order.
              </p>

              <p>
                Whether it's a single job or several things that need doing around
                the property, I can help work through them.
              </p>

              <h2>Getting your property ready for your next visit</h2>

              <p>
                Perhaps you want the garden tidied before you arrive, repairs
                completed while you're away, or a room painted so it's ready for
                your next stay. Having the work arranged in advance means you can
                spend less of your time dealing with jobs when you get here.
              </p>

              <p>
                If you have a list of things that need attention, we can discuss
                what's involved and arrange the work accordingly.
              </p>

              <h2>Local help for your French property</h2>

              <p>
                Based in Haute-Vienne, I undertake property maintenance and
                improvement work across Haute-Vienne, Creuse and Indre. Whether
                you need help with a neglected garden, repairs around the house
                or a larger project, feel free to get in touch.
              </p>

              <p>
                Send me a description of the work along with a few photos if
                possible, and I'll let you know how I can help.
              </p>

              <p>
                <a href="/contact/">Get in touch for a quote</a>
              </p>
            </div>

          </div>




        </div>
      </div>
    </main >
  );
}
