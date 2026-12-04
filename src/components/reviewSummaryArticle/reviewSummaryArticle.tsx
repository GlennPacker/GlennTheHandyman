import styles from './reviewSummaryArticle.module.css';

type ReviewSummaryArticleProps = {
    service: string;
    reviewTitle?: string;
    title?: string;
    message: string
    name: string;
};

export default function ReviewSummaryArticle({
    service,
    reviewTitle,
    title,
    message,
    name
}: ReviewSummaryArticleProps) {
    const splitDescription = (message).split(' ').length
    if (splitDescription > 45) {
        message = message.split(' ').slice(0, 45).join(' ') + '... '
    }

    return (
        <article className={styles.reviewCard}>
            <div className={styles.reviewStars} aria-label="5 out of 5 stars">
                ★★★★★
            </div>
            <span className={styles.reviewService}>{service}</span>
            <h3>{reviewTitle || title}</h3>
            <p>{message}
                {splitDescription > 45 && <a href="/reviews">Read more</a>}
            </p>
            <span className={styles.reviewAuthor}>{name}</span>
        </article>
    );
}