'use client';

import { useEffect, useState } from 'react';
import { fetchFinanceData } from '@/lib/api';
import styles from '../page.module.css';

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const data = await fetchFinanceData('expenses');
                setExpenses(data);
            } catch (error) {
                console.error('Failed to load expenses:', error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) return <div className={styles.loading}>Loading Expenses...</div>;

    return (
        <div className="reveal">
            <header className={styles.header}>
                <div>
                    <h1 className="gradient-text">Operating Expenses</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Detailed tracking of business expenditures and cash outflow</p>
                </div>
            </header>

            <section className="glass-panel" style={{ overflow: 'hidden' }}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Event / Title</th>
                            <th>Category</th>
                            <th>Magnitude</th>
                            <th>Narrative</th>
                        </tr>
                    </thead>
                    <tbody>
                        {expenses.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No expense records found.</td></tr>
                        ) : (
                            expenses.map(expense => (
                                <tr key={expense.id}>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{expense.date}</td>
                                    <td style={{ fontWeight: '600' }}>{expense.title}</td>
                                    <td>
                                        <span className={styles.pill}>
                                            {expense.category}
                                        </span>
                                    </td>
                                    <td style={{ fontWeight: '700', color: 'var(--accent-rose)' }}>
                                        -${parseFloat(expense.amount).toLocaleString()}
                                    </td>
                                    <td style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{expense.description || 'No description provided'}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </section>
        </div>
    );
}
