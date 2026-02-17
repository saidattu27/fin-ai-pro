import Link from 'next/link';
import { LayoutDashboard, FileText, CreditCard, Target, Settings, BrainCircuit } from 'lucide-react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
    return (
        <div className={styles.sidebar}>
            <div className={styles.logo}>
                <div className={styles.logoOrb}></div>
                <span>FinAI</span>
            </div>

            <nav className={styles.nav}>
                <Link href="/" className={styles.navItem}>
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                </Link>
                <Link href="/invoices" className={styles.navItem}>
                    <FileText size={18} />
                    <span>Invoices</span>
                </Link>
                <Link href="/expenses" className={styles.navItem}>
                    <CreditCard size={18} />
                    <span>Expenses</span>
                </Link>
                <Link href="/goals" className={styles.navItem}>
                    <Target size={18} />
                    <span>Goals</span>
                </Link>
            </nav>

            <div className={styles.footer}>
                <div className={styles.aiBadge}>
                    <BrainCircuit size={14} />
                    <span>AI Engine Active</span>
                </div>
                <div className={styles.user}>
                    <div className={styles.avatar}></div>
                    <div className={styles.userName}>Founder</div>
                </div>
            </div>
        </div>
    );
}
