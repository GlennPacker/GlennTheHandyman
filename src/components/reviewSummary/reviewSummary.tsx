import styles from './reviewSummary.module.css';
import ReviewSummaryArticle from "../reviewSummaryArticle/reviewSummaryArticle";
import Link from 'next/link';
import reviewData from '../reviews/ReviewData.json';
import { ReviewFormModel } from '@/types/reviewFormModel';

export default function ReviewSummary() {
  const orderedData = reviewData.sort((a, b) => (a.id > b.id ? -1 : 0)) as [ReviewFormModel]

  const wouldUseAgainData = reviewData.reduce((a, r) => a = {
    wouldUse: a.wouldUse + (r.wouldYouUseThemAgain === 'Yes' ? 1 : 0),
    total: a.total + (r.wouldYouUseThemAgain ? 1 : 0)
  }, { wouldUse: 0, total: 0 });
  const wouldUse = wouldUseAgainData.wouldUse / wouldUseAgainData.total;
  const score = reviewData.reduce((a, r) => a += r.rating || 0, 0);

  const avgScore = (score / (reviewData.length)).toFixed(2)

  const service = (review: ReviewFormModel) => {
    if (review.customMadeGates) return "Custom made gates";
    if (review.gardening) return "Gardening";
    if (review.generalMaintenance) return "General maintenance";
    if (review.gutters) return "Gutters";
    if (review.installations) return "Installations";
    if (review.painting) return "Painting";
    if (review.powerWashing) return "Pressure wash";
    if (review.repairs) return "Repairs";
    if (review.repointing) return "Repointing";
    if (review.strimming) return "Strimming";
    if (review.studWalls) return "Stud walls";
    if (review.tiling) return "Tiling";
    return "Handyman services";
  };

  return (
    <>
      <section className={styles.customerReviews}>
        <div className={styles.reviewsContainer}>
          <div className={styles.reviewsHeader}>
            <span className={styles.reviewsEyebrow}>CUSTOMER FEEDBACK</span>
            <h2>Trusted by homeowners across the region</h2>
            <p>
              I'm proud of the relationships I build with my customers
              and the standard of work I provide. Here's what some of
              them have to say.
            </p>
          </div>

          <div className={styles.reviewStats}>
            <div className={styles.reviewStat}>
              <strong>{avgScore}/5</strong>
              <span>Overall customer rating</span>
            </div>

            <div className={styles.reviewStat}>
              <strong>{reviewData.length}</strong>
              <span>
                Customer reviews
              </span>
              <div>
                <span>
                  <a
                    href='/reviews'
                  >
                    see reviews
                  </a>
                </span>
              </div>
            </div>

            <div className={styles.reviewStat}>
              <strong>{+wouldUse.toFixed(2) * 100}%</strong>
              <span>Would use again</span>
            </div>
          </div>
        </div>
        <div className={styles.reviewCards}>
          {orderedData.map((review, index) => (
            index < 8 &&
            <ReviewSummaryArticle
              key={review.name}
              service={service(review)}
              {...review}
            />
          ))}


        </div>

        <div className={styles.reviewsFooter}>
          <a href="/reviews" className={styles.reviewsButton}>
            Read all customer reviews
          </a>
        </div>
      </section>
    </>
  );
}