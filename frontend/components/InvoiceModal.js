'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera, Upload, Loader2, Sparkles } from 'lucide-react';
import { scanReceipt } from '@/lib/api';
import styles from './InvoiceModal.module.css';

export default function InvoiceModal({ isOpen, onClose, onSubmit, initialData }) {
    const [isScanning, setIsScanning] = useState(false);
    const [formData, setFormData] = useState(initialData || {
        customer_name: '',
        amount: '',
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleScan = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsScanning(true);
        const apiData = new FormData();
        apiData.append('receipt', file);

        try {
            const result = await scanReceipt(apiData);
            setFormData(prev => ({
                ...prev,
                customer_name: result.customer_name || prev.customer_name,
                amount: result.amount || prev.amount,
                date: result.date || prev.date,
            }));
        } catch (error) {
            console.error(error);
            alert("Neural scan failed. Please check backend connection or file type.");
        } finally {
            setIsScanning(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <AnimatePresence>
            <div className={styles.overlay}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className={styles.modal}
                >
                    <div className={styles.header}>
                        <div>
                            <h2>{initialData ? 'Update Record' : 'Initialize Record'}</h2>
                            <p className={styles.subtitle}>AI-Assisted Transaction Entry</p>
                        </div>
                        <button onClick={onClose} className={styles.closeBtn}><X size={20} /></button>
                    </div>

                    <div className={styles.scanSection}>
                        <div className={styles.scanCard}>
                            <div className={styles.scanIcon}>
                                <Sparkles size={24} className={styles.sparkle} />
                                {isScanning ? <Loader2 size={32} className={styles.spin} /> : <Camera size={32} />}
                            </div>
                            <div className={styles.scanText}>
                                <h3>{isScanning ? 'Neural Scanning...' : 'Scan Receipt'}</h3>
                                <p>Upload a photo for AI data extraction</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => fileInputRef.current.click()}
                                className={styles.uploadBtn}
                                disabled={isScanning}
                            >
                                <Upload size={18} /> {isScanning ? 'Processing...' : 'Upload Image'}
                            </button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleScan}
                                style={{ display: 'none' }}
                                accept="image/*"
                            />
                        </div>
                    </div>

                    <form onSubmit={async (e) => {
                        e.preventDefault();
                        try {
                            const submitData = {
                                ...formData,
                                amount: parseFloat(formData.amount)
                            };
                            await onSubmit(submitData);
                        } catch (err) {
                            alert("Submission failed: " + err.message);
                        }
                    }} className={styles.form}>
                        <div className={styles.group}>
                            <label>Customer Entity</label>
                            <input
                                name="customer_name"
                                value={formData.customer_name}
                                onChange={handleChange}
                                required
                                placeholder="Acme Global Inc."
                            />
                        </div>

                        <div className={styles.row}>
                            <div className={styles.group}>
                                <label>Magnitude ($)</label>
                                <input
                                    name="amount"
                                    type="number"
                                    step="0.01"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                    placeholder="0.00"
                                />
                            </div>
                            <div className={styles.group}>
                                <label>Status Classification</label>
                                <select name="status" value={formData.status} onChange={handleChange}>
                                    <option value="pending">Pending</option>
                                    <option value="paid">Paid</option>
                                    <option value="overdue">Overdue</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.row}>
                            <div className={styles.group}>
                                <label>Effective Date</label>
                                <input name="date" type="date" value={formData.date} onChange={handleChange} required />
                            </div>
                            <div className={styles.group}>
                                <label>Termination Date</label>
                                <input name="due_date" type="date" value={formData.due_date} onChange={handleChange} required />
                            </div>
                        </div>

                        <div className={styles.actions}>
                            <button type="button" onClick={onClose} className={styles.secondaryBtn}>Cancel</button>
                            <button type="submit" className="premium-btn">Complete Transaction</button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
