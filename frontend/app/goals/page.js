'use client';

import { useEffect, useState } from 'react';
import { fetchFinanceData } from '@/lib/api';
import styles from '../page.module.css';

export default function GoalsPage() {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const data = await fetchFinanceData('goals');
                setGoals(data);
            } catch (error) {
                console.error('Failed to load goals:', error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) return <div className={styles.loading}>Loading Goals...</div>;

    return (
        <div className="animate-fade-in">
            <header className={styles.header}>
                <h1 className="gradient-text">Financial Goals</h1>
                <p>Monitor your progress towards key financial milestones.</p>
            </header>

            <div className={styles.goalsGrid}>
                {goals.map(goal => {
                    const progress = (parseFloat(goal.current_amount) / parseFloat(goal.target_amount)) * 100;
                    return (
                        <div key={goal.id} className="glass-panel" style={{ padding: '24px' }}>
                            <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '700' }}>{goal.title}</h3>
                            <div className={styles.progressContainer}>
                                <div className={styles.progressBar} style={{ width: `${progress}%` }}></div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-muted)' }}>
                                    ${parseFloat(goal.current_amount).toLocaleString()} / ${parseFloat(goal.target_amount).toLocaleString()}
                                </span>
                                <span style={{ fontWeight: '700', color: 'var(--accent-primary)' }}>{progress.toFixed(1)}%</span>
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', borderTop: '1px solid var(--glass-border)', paddingTop: '12px' }}>
                                Target Deadline: {goal.deadline}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
