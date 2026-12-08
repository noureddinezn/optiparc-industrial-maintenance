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
        };
        fetchAll();
    }, []);

    const totalDonut = donutData.reduce((acc, d) => acc + d.value, 0);

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-slate-500">
                    <i className="fa-solid fa-spinner fa-spin fa-2x text-emerald-500" aria-hidden="true"></i>
                    <p className="font-medium text-sm">Chargement du tableau de bord...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">

            {/* ═══ HEADER ═══ */}
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                            <i className="fa-solid fa-chart-line w-5 h-5" ></i>
                        </div>
                        Espace Administrateur
                    </h1>
                    <p className="text-slate-500 text-sm mt-1 ml-1">Supervision en temps réel de votre parc industriel et des interventions.</p>
                </div>
                <div className="bg-white px-4 py-2.5 rounded-xl shadow-sm border border-slate-200 text-sm font-semibold text-slate-600 flex items-center gap-2 whitespace-nowrap">
                    <i className="fa-solid fa-clock w-4 h-4 text-emerald-500" ></i>
                    Mis à jour : <span className="text-emerald-600 font-bold">En direct</span>
                </div>
            </header>

            {/* ═══ KPI GRID (4 Cards) ═══ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <KPICard
                    icon={'fa-microchip'}
                    iconBg="bg-indigo-50"
                    iconColor="text-indigo-600"
                    label="Total Machines"
                    value={stats.totalMachines}
                    subtitle="Enregistrées dans le système"
                    subtitleColor="text-slate-400"
                />
                <KPICard
                    icon={'fa-check-circle'}
                    iconBg="bg-emerald-50"
                    iconColor="text-emerald-600"
                    label="Taux de Disponibilité"
                    value={`${stats.disponibilite}%`}
                    subtitle="Sur l'ensemble du parc"
                    subtitleColor="text-slate-400"
                />
                <KPICard
                    icon={'fa-triangle-exclamation'}
                    iconBg="bg-amber-50"
                    iconColor="text-amber-600"
                    label="Machines en Panne"
                    value={stats.enPanne}
                    subtitle={`${stats.enPanne} en attente`}
                    subtitleColor="text-amber-600"
                />
                <KPICard
                    icon={'fa-screwdriver-wrench'}
                    iconBg="bg-sky-50"
                    iconColor="text-sky-600"
                    label="Interventions en Cours"
                    value={stats.interventions}
                    subtitle="Ouvertes à clôturer"
                    subtitleColor="text-slate-400"
                />
            </div>

            {/* ═══ CHARTS ROW ═══ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* ── Area Chart (2/3 width) ── */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-slate-800">Suivi de la Disponibilité</h2>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                            Cible : 95%
                        </span>
                    </div>
                    <div className="h-64 sm:h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activityData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorMachines" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#94a3b8', fontWeight: 600 }}
                                    domain={[60, 100]}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey="machines"
                                    stroke="#10b981"
                                    strokeWidth={3}
                                    fill="url(#colorMachines)"
                                    dot={{ r: 4, fill: '#10b981', stroke: '#fff', strokeWidth: 2 }}
                                    activeDot={{ r: 6, fill: '#10b981', stroke: '#fff', strokeWidth: 3 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* ── Donut Chart (1/3 width) ── */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 flex flex-col">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Répartition par Statut</h2>
                    <div className="flex-1 flex items-center justify-center">
                        <div className="relative w-48 h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={donutData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={55}
                                        outerRadius={80}
                                        paddingAngle={4}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {donutData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={DONUT_COLORS[index % DONUT_COLORS.length]} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            {/* Center Label */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span className="text-2xl font-black text-slate-900">{totalDonut}</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Machines</span>
                            </div>
                        </div>
                    </div>
                    {/* Legend */}
                    <div className="grid grid-cols-1 gap-2.5 mt-4 pt-4 border-t border-slate-100">
                        {donutData.map((entry, index) => (
                            <div key={entry.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: DONUT_COLORS[index] }} />
                                    <span className="text-sm font-medium text-slate-600">{entry.name}</span>
                                </div>
                                <span className="text-sm font-bold text-slate-800">({entry.value})</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══ BOTTOM ROW: ALERTS ═══ */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="flex items-center justify-between px-6 sm:px-8 pt-6 sm:pt-8 pb-4">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2.5">
                        <i className="fa-solid fa-bell text-rose-500 w-5 h-5" ></i>
                        Alertes Majeures Non Résolues
                    </h2>
                    <button className="text-slate-400 hover:text-slate-600 transition-colors p-1">
                        <i className="fa-solid fa-external-link-alt w-4 h-4" ></i>
                    </button>
                </div>

                <div className="divide-y divide-slate-100">
                    {alertsData.map((alert) => (
                        <div key={alert.id} className="flex items-center justify-between px-6 sm:px-8 py-4 hover:bg-slate-50/80 transition-colors group">
                            <div className="flex items-center gap-4 min-w-0 flex-1">
                                {/* Priority Badge */}
                                <span className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black text-white ${
                                    alert.priority === 'P1' ? 'bg-rose-500' :
                                    alert.priority === 'P2' ? 'bg-amber-500' : 'bg-sky-500'
                                }`}>
                                    {alert.priority}
                                </span>

                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-slate-800 truncate">{alert.machine}</p>
                                    <p className="text-xs text-slate-400 truncate mt-0.5">{alert.desc}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 flex-shrink-0 ml-4">
                                <span className="text-xs font-medium text-slate-400 hidden sm:block whitespace-nowrap">{alert.date}</span>
                                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg whitespace-nowrap ${
                                    alert.status === 'Ouvert'
                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                        : 'bg-rose-50 text-rose-600 border border-rose-200'
                                }`}>
                                    {alert.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
