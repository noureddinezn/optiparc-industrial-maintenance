import React, { useState, useEffect } from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import api from '../../services/api';

/* ─── Placeholder: No historical monthly endpoint yet, using static data for the area chart ─── */
const activityData = [
    { name: 'Jan', machines: 82 },
    { name: 'Fév', machines: 88 },
    { name: 'Mar', machines: 78 },
    { name: 'Avr', machines: 90 },
    { name: 'Mai', machines: 95 },
    { name: 'Jun', machines: 92 },
];

const DONUT_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

/* ─── Custom Tooltip for Area Chart ─── */
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl text-sm">
                <p className="font-bold">{label}</p>
                <p className="text-emerald-300 font-mono mt-0.5">{payload[0].value}% disponibilité</p>
            </div>
        );
    }
    return null;
};

/* ─── KPI Card Component ─── */
const KPICard = ({ icon, iconBg, iconColor, label, value, subtitle, subtitleColor, trend, trendUp }) => (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-300 flex items-center justify-between group">
        <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{value}</h3>
            {subtitle && (
                <p className={`text-xs font-semibold mt-1.5 flex items-center gap-1.5 ${subtitleColor || 'text-slate-400'}`}>
                    {trend !== undefined && (
                        <i className={`fa-solid ${trendUp ? 'fa-arrow-up' : 'fa-arrow-down'} w-2.5 h-2.5`}></i>
                    )}
                    {subtitle}
                </p>
            )}
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${iconBg} group-hover:scale-110 transition-transform duration-300`}>
            <i className={`fa-solid ${icon} w-6 h-6 ${iconColor}`} ></i>
        </div>
    </div>
);

/* ─── Main Dashboard Component ─── */
const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalMachines: 0,
        disponibilite: 0,
        enPanne: 0,
        interventions: 0
    });
    const [donutData, setDonutData] = useState([]);
    const [alertsData, setAlertsData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [dashboardRes, alertesRes] = await Promise.all([
                    api.get('/admin/dashboard-data'),
                    api.get('/alertes/non-resolues')
                ]);

                const { stats: dashStats, etat_machines } = dashboardRes.data;

                setStats({
                    totalMachines: dashStats?.total_machines || 0,
                    disponibilite: dashStats?.disponibilite || 0,
                    enPanne: dashStats?.en_panne || 0,
                    interventions: dashStats?.interventions_en_cours || 0
                });
                setDonutData([
                    { name: 'Actif', value: etat_machines?.actif || 0 },
                    { name: 'En Maintenance', value: etat_machines?.en_maintenance || 0 },
                    { name: 'En Panne', value: etat_machines?.en_panne || 0 },
                ]);

                // Map real alertes to display format
                const alertes = alertesRes.data || [];
                setAlertsData(alertes.map(a => ({
                    id: a.id,
                    priority: a.niveau === 'critique' ? 'P1' : 'P2',
                    machine: a.machine?.nom || 'Machine inconnue',
                    desc: a.message,
                    date: new Date(a.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
                    status: a.statut === 'resolue' ? 'Résolu' : a.statut === 'en_cours' ? 'En cours' : 'Ouvert'
                })));
            } catch (error) {
                console.error('Dashboard fetch error:', error);
                setStats({ totalMachines: 0, disponibilite: 0, enPanne: 0, interventions: 0 });
                setDonutData([
                    { name: 'Actif', value: 0 },
                    { name: 'En Maintenance', value: 0 },
                    { name: 'En Panne', value: 0 },
                ]);
                setAlertsData([]);
            } finally {
                setLoading(false);
            }
