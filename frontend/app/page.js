'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, TrendingUp, DollarSign, ArrowUpRight, ArrowDownRight, Sparkles, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchFinanceData, fetchAnalyticsData, generateInsight, fetchDashboardStats } from '@/lib/api';
import styles from './page.module.css';

const StatCard = ({ title, value, detail, trend, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-panel"
    style={{ padding: '24px' }}
  >
    <div className={styles.statHeader}>
      <div className={styles.statIcon}><Icon size={20} /></div>
      {trend && (
        <span className={trend > 0 ? styles.trendUp : styles.trendDown}>
          {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className={styles.statTitle}>{title}</div>
    <div className={styles.statValue}>{value}</div>
    <div className={styles.statDetail}>{detail}</div>
  </motion.div>
);

export default function Dashboard() {
  const [data, setData] = useState({
    invoices: [],
    expenses: [],
    insights: [],
    chartData: []
  });
  const [loading, setLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    async function loadAll() {
      setLoading(true);
      try {
        const results = await Promise.allSettled([
          fetchFinanceData('invoices'),
          fetchFinanceData('expenses'),
          fetchAnalyticsData('insights'),
          fetchDashboardStats()
        ]);

        const [inv, exp, ins, stats] = results.map(r => r.status === 'fulfilled' ? r.value : []);
        const dashboardStats = results[3].status === 'fulfilled' ? results[3].value : { chart_data: [] };

        setData({
          invoices: Array.isArray(inv) ? inv : [],
          expenses: Array.isArray(exp) ? exp : [],
          insights: Array.isArray(ins) ? ins : [],
          chartData: dashboardStats.chart_data || []
        });
      } catch (err) {
        console.error("Critical dashboard load failure:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAll();
  }, []);

  const statsCore = useMemo(() => {
    const income = data.invoices.filter(i => i.status === 'paid').reduce((s, i) => s + parseFloat(i.amount), 0);
    const costs = data.expenses.reduce((s, e) => s + parseFloat(e.amount), 0);
    return { income, costs, profit: income - costs };
  }, [data]);

  const handleRunAI = async () => {
    setIsAnalyzing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const newInsight = await generateInsight();
      setData(prev => ({ ...prev, insights: [newInsight, ...prev.insights] }));
    } catch (err) {
      alert("AI analysis failed: " + err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (loading) return (
    <div className={styles.loaderFull}>
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className={styles.loaderOrb}
      />
      <span>Synchronizing Financial Data...</span>
    </div>
  );

  return (
    <div className={styles.container}>
      <motion.header
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className={styles.header}
      >
        <div>
          <h1 className="gradient-text">Intelligence Overview</h1>
          <p className={styles.subtitle}>Analyzing real-time business performance and growth vectors.</p>
        </div>
        <button onClick={handleRunAI} disabled={isAnalyzing} className="premium-btn">
          <Brain size={18} className={isAnalyzing ? styles.spin : ''} />
          {isAnalyzing ? 'Analyzing...' : 'Execute AI Audit'}
        </button>
      </motion.header>

      <div className={styles.gridStats}>
        <StatCard
          title="Consolidated Revenue"
          value={`$${statsCore.income.toLocaleString()}`}
          detail="Past 30 days performance"
          trend={12.4}
          icon={TrendingUp}
        />
        <StatCard
          title="Operating Expenses"
          value={`$${statsCore.costs.toLocaleString()}`}
          detail="Fixed & Variable costs"
          trend={-2.1}
          icon={ArrowDownRight}
        />
        <StatCard
          title="Current Net Profit"
          value={`$${statsCore.profit.toLocaleString()}`}
          detail={`Profit Margin: ${((statsCore.profit / (statsCore.income || 1)) * 100).toFixed(1)}%`}
          icon={DollarSign}
        />
      </div>

      <div className={styles.chartSection + " glass-panel"}>
        <div className={styles.chartHeader}>
          <div className={styles.sectionTitle}>
            <BarChart3 size={18} />
            <h2>Cash Flow Trajectory</h2>
          </div>
          <div className={styles.chartLegend}>
            <span className={styles.legendIn}>Revenue</span>
            <span className={styles.legendOut}>Expenses</span>
          </div>
        </div>
        <div style={{ width: '100%', height: 300, marginTop: '20px' }}>
          <ResponsiveContainer>
            <AreaChart data={data.chartData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-rose)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--accent-rose)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                dy={10}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="var(--accent-primary)"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRev)"
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke="var(--accent-rose)"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorExp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <section className={styles.aiSection}>
          <div className={styles.sectionTitle}>
            <Sparkles size={18} />
            <h2>AI-Driven Strategic Insights</h2>
          </div>
          <div className={styles.insightsWrapper}>
            <AnimatePresence>
              {data.insights.map((insight, idx) => (
                <motion.div
                  key={insight.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`${styles.insightCard} ${styles[insight.insight_type]}`}
                >
                  <div className={styles.insightMeta}>
                    <span className={styles.typeTag}>{insight.insight_type}</span>
                    <span className={styles.timestamp}>{new Date(insight.created_at).toLocaleTimeString()}</span>
                  </div>
                  <p>{insight.message}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className={styles.tableSection}>
          <div className={styles.sectionTitle}>
            <h2>Flow Registry</h2>
          </div>
          <div className="glass-panel" style={{ overflow: 'hidden' }}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Classification</th>
                  <th style={{ textAlign: 'right' }}>Magnitude</th>
                </tr>
              </thead>
              <tbody>
                {data.expenses.slice(0, 8).map(e => (
                  <tr key={e.id}>
                    <td>{e.title}</td>
                    <td><span className={styles.pill}>{e.category}</span></td>
                    <td style={{ textAlign: 'right', fontWeight: '700' }}>-${parseFloat(e.amount).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
