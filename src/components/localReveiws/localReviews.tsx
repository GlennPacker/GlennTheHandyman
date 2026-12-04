import { ReviewFormModel } from '@/types/reviewFormModel';
import styles from './localReviews.module.css';
import reviews from '../reviews/ReviewData.json';
import ReviewSummaryArticle from '../reviewSummaryArticle/reviewSummaryArticle';

type props = {
  showStats?: boolean;
  filter?: string;
  show?: number;
}

export default function Reviews({ filter, show = 5, showStats = false }: props) {
  const orderedData = reviews.sort((a, b) => (a.id > b.id ? -1 : 0)) as [ReviewFormModel]
  const fl = filter?.toLocaleLowerCase();
  const filteredData = orderedData.filter(r => r.department?.toLocaleLowerCase() === fl || r.town?.toLocaleLowerCase() === fl);

  const data = filteredData.filter((_, i) => i < show);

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
    <section className={styles.customerReviews}>
      <div className={styles.reviewsContainer}>
        <div className={styles.reviewsHeader}>
          <span className={styles.reviewsEyebrow}>CUSTOMER FEEDBACK</span>
          <h2>What Clients in {filter} Say</h2>
        </div>
        <div className={styles.reviewCards}>
          {
            data.map((review: ReviewFormModel, index: number) =>
              <ReviewSummaryArticle
                key={`${index}`}
                {...review}
                service={service(review)}
              />
            )
          }
        </div>
      </div>
      <div className={styles.reviewsFooter}>
        <a href="/reviews" className={styles.reviewsButton}>
          Read all customer reviews
        </a>
      </div>

    </section>
  )
}
