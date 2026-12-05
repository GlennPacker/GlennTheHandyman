import Link from 'next/link';
import styles from './reviewSummaryArticle.module.css';

type ReviewSummaryArticleProps = {
    service: string;
    reviewTitle?: string;
    title?: string;
    message: string
    name: string;
    town: string;
    department: string;
};

const hasDepartmentPage = (department: string) => ['haute vienne', 'creuse', 'indre'].includes(department.toLocaleLowerCase());
const departmentPage = (department: string) => department.toLocaleLowerCase() === 'haute vienne' ? 'handyman-gardening-haute-vienne' : department.toLocaleLowerCase();

export default function ReviewSummaryArticle({
    service,
    reviewTitle,
    title,
    message,
    name,
    department,
    town
}: ReviewSummaryArticleProps) {
    const splitDescription = (message).split(' ').length
    if (splitDescription > 45) {
        message = message.split(' ').slice(0, 45).join(' ') + '... '
    }

    const firstName = name.split(' ')[0];
    const lastName = name.split(' ')[1];
    if (lastName && lastName.length > 1 && firstName && firstName.length > 1) {
        name = name.split(' ')[0][0] + ' ' + name.split(' ')[1]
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
            <span className={styles.authorLine}>
                <span className={styles.reviewAuthor}>{name} </span>
                {!hasDepartmentPage(department) && town && <span>({town})</span>}
                {hasDepartmentPage(department) && town && <Link className={styles.departmentlink} href={`/${departmentPage(department)}`}>({town})</Link>}
            </span>
        </article >
    );
}