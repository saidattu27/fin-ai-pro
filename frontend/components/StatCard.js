import styles from './StatCard.module.css';

export default function StatCard({ title, value, type, icon }) {
    return (
        <div className={`${styles.card} glass-card`}>
            <div className={styles.header}>
                <div className={styles.title}>{title}</div>
                {icon && <div className={`${styles.icon} ${styles[type]}`}>{icon}</div>}
            </div>
            <div className={styles.value}>{value}</div>
            <div className={`${styles.indicator} ${styles[type]}`}>
                {type === 'income' ? '+12% from last month' : type === 'expense' ? '+2% from last month' : 'Stable'}
            </div>
        </div>
    );
}
