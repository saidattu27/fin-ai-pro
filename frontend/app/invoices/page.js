'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, CheckCircle, Clock, AlertCircle, Filter } from 'lucide-react';
import { fetchFinanceData, createInvoice, updateInvoice, deleteInvoice } from '@/lib/api';
import InvoiceModal from '@/components/InvoiceModal';
import styles from './Invoices.module.css';

export default function InvoicesPage() {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState({ isOpen: false, data: null });

    const loadData = async () => {
        try {
            const data = await fetchFinanceData('invoices');
            setInvoices(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, []);

    if (loading) return (
        <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="reveal">Preparing Ledger...</div>
        </div>
    );

    return (
        <div className="reveal">
            <header className={styles.header}>
                <div>
                    <h1 className="gradient-text">Revenue Registry</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Transaction logging and billing lifecycle management</p>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.filterBtn}><Filter size={16} /> Filters</button>
                    <button onClick={() => setModal({ isOpen: true, data: null })} className="premium-btn">
                        <Plus size={18} /> New Entry
                    </button>
                </div>
            </header>

            <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Entity</th>
                            <th>Classification</th>
                            <th>Issue Date</th>
                            <th>Amount</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.map((inv, idx) => (
                            <motion.tr
                                key={inv.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className={styles.row}
                            >
                                <td>
                                    <div className={styles.entityName}>{inv.customer_name}</div>
                                    <div className={styles.entityId}>ID: {inv.id.toString().padStart(6, '0')}</div>
                                </td>
                                <td>
                                    <span className={`${styles.statusBadge} ${styles[inv.status]}`}>
                                        {inv.status}
                                    </span>
                                </td>
                                <td style={{ color: 'var(--text-muted)' }}>{inv.date}</td>
                                <td className={styles.amount}>${parseFloat(inv.amount).toLocaleString()}</td>
                                <td>
                                    <div className={styles.actions}>
                                        <button onClick={() => setModal({ isOpen: true, data: inv })} className={styles.iconBtn}><Edit2 size={16} /></button>
                                        <button onClick={async () => { await deleteInvoice(inv.id); loadData(); }} className={styles.iconBtn + " " + styles.delete}><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <InvoiceModal
                isOpen={modal.isOpen}
                onClose={() => setModal({ isOpen: false, data: null })}
                onSubmit={async (d) => {
                    modal.data ? await updateInvoice(modal.data.id, d) : await createInvoice(d);
                    setModal({ isOpen: false, data: null });
                    loadData();
                }}
                initialData={modal.data}
            />
        </div>
    );
}
