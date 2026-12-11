import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

/* ═══════════════════════════════════════════
   STATUS CONFIG
   ═══════════════════════════════════════════ */
const STATUS = {
    opérationnel: {
        label: 'Opérationnel',
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/20',
        dot: 'bg-emerald-500',
        dotPulse: true,
        bar: 'bg-emerald-500',
        icon: 'fa-circle-check',
        iconColor: 'text-emerald-500',
        cardBorder: 'border-slate-200 hover:border-emerald-300',
        cardGlow: 'hover:shadow-emerald-500/10',
        topBar: 'bg-emerald-500',
        text: 'Fonctionnement normal',
        textColor: 'text-emerald-600',
    },
    en_panne: {
        label: 'En Panne',
        badge: 'bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-500/20',
        dot: 'bg-rose-500',
        dotPulse: true,
        bar: 'bg-rose-500',
        icon: 'fa-circle-xmark',
        iconColor: 'text-rose-500',
        cardBorder: 'border-rose-200 hover:border-rose-400',
        cardGlow: 'hover:shadow-rose-500/10',
        topBar: 'bg-rose-500',
        text: 'Intervention requise',
        textColor: 'text-rose-600',
    },
    en_maintenance: {
        label: 'Maintenance',
        badge: 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-500/20',
        dot: 'bg-amber-500',
        dotPulse: false,
        bar: 'bg-amber-400',
        icon: 'fa-screwdriver-wrench',
        iconColor: 'text-amber-500',
        cardBorder: 'border-amber-200 hover:border-amber-400',
        cardGlow: 'hover:shadow-amber-500/10',
        topBar: 'bg-amber-400',
        text: 'En cours de maintenance',
        textColor: 'text-amber-600',
    },
};

const getStatus = (statut) => STATUS[statut] ?? {
    label: statut ?? 'Inconnu',
    badge: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
    dotPulse: false,
    bar: 'bg-slate-400',
    icon: 'fa-circle-question',
    iconColor: 'text-slate-400',
    cardBorder: 'border-slate-200 hover:border-slate-300',
    cardGlow: 'hover:shadow-slate-500/10',
    topBar: 'bg-slate-400',
    text: 'Statut inconnu',
    textColor: 'text-slate-500',
};

/* ═══════════════════════════════════════════
   MACHINE CARD
   ═══════════════════════════════════════════ */
const MachineCard = ({ machine, onClick }) => {
    const s = getStatus(machine.statut);

    return (
        <div
            onClick={onClick}
            className={`group relative bg-white rounded-2xl border shadow-sm hover:shadow-lg ${s.cardBorder} ${s.cardGlow} transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1`}
        >
            {/* Top accent bar */}
            <div className={`h-1 w-full ${s.topBar}`} />

            <div className="p-6">
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-5">
                    {/* Machine icon + info */}
                    <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            <i className={`fa-solid fa-industry text-lg ${s.iconColor}`} aria-hidden="true"></i>
                        </div>
                        <div className="min-w-0">
                            <h3 className="font-bold text-base text-slate-900 truncate group-hover:text-green-700 transition-colors">
                                {machine.nom}
                            </h3>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">
                                <i className="fa-solid fa-hashtag text-[9px] mr-0.5"></i>
                                {String(machine.id).padStart(3, '0')}
                            </p>
                        </div>
                    </div>

                    {/* Status badge */}
                    <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${s.badge}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${s.dotPulse ? 'animate-pulse' : ''}`} />
                        {s.label}
                    </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 rounded-xl px-3 py-2.5 mb-5 border border-slate-100">
                    <i className="fa-solid fa-location-dot text-xs text-slate-400" aria-hidden="true"></i>
                    <span className="truncate font-medium">{machine.emplacement || 'Emplacement non défini'}</span>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                        <i className={`fa-solid ${s.icon} text-xs ${s.iconColor}`} aria-hidden="true"></i>
                        <span className={`text-xs font-semibold ${s.textColor}`}>{s.text}</span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-green-600 flex items-center justify-center transition-all duration-300">
                        <i className="fa-solid fa-arrow-right text-xs text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" aria-hidden="true"></i>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════
   STAT CARD
   ═══════════════════════════════════════════ */
const StatCard = ({ icon, iconBg, iconColor, value, label, sub }) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
            <i className={`fa-solid ${icon} text-xl ${iconColor}`} aria-hidden="true"></i>
        </div>
        <div>
            <p className="text-2xl font-black text-slate-900">{value}</p>
            <p className="text-sm font-semibold text-slate-600">{label}</p>
            {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
        </div>
    </div>
);

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */
const TechMachinesList = () => {
    const navigate = useNavigate();
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('tous');
    const [view, setView] = useState('grid'); // 'grid' | 'list'

    useEffect(() => { fetchMachines(); }, []);

    const fetchMachines = async () => {
        try {
            setLoading(true);
            const response = await api.get('/machines');
            setMachines(response.data);
        } catch {
            setMachines([]);
        } finally {
            setLoading(false);
        }
    };

    /* ── Derived stats ── */
    const stats = useMemo(() => ({
        total:        machines.length,
        operational:  machines.filter(m => m.statut === 'opérationnel').length,
        panne:        machines.filter(m => m.statut === 'en_panne').length,
        maintenance:  machines.filter(m => m.statut === 'en_maintenance').length,
    }), [machines]);

    /* ── Filtered list ── */
    const filtered = useMemo(() => machines.filter(m => {
        const matchSearch = (m.nom + m.emplacement).toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'tous' || m.statut === filter;
        return matchSearch && matchFilter;
    }), [machines, search, filter]);

    const FILTERS = [
        { key: 'tous',           label: 'Toutes',      count: stats.total },
        { key: 'opérationnel',   label: 'Opérationnel',count: stats.operational },
        { key: 'en_panne',       label: 'En Panne',    count: stats.panne },
        { key: 'en_maintenance', label: 'Maintenance', count: stats.maintenance },
    ];

    return (
        <div className="max-w-[1400px] mx-auto pb-16">

            {/* ── Page Header ── */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-1 h-6 bg-green-600 rounded-full" />
                        <span className="text-xs font-bold uppercase tracking-widest text-green-700">Parc Industriel</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mes Machines</h1>
                    <p className="text-slate-500 text-sm mt-1.5">
                        Supervisez et diagnostiquez vos équipements assignés.
                    </p>
                </div>
                <button
                    onClick={fetchMachines}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:border-green-400 hover:text-green-700 transition-all shadow-sm self-start sm:self-auto"
                >
                    <i className="fa-solid fa-rotate-right text-xs" aria-hidden="true"></i>
                    Actualiser
                </button>
            </div>

            {/* ── Stats Grid ── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon="fa-industry"            iconBg="bg-slate-100"    iconColor="text-slate-700"   value={stats.total}        label="Total Machines"     sub="Parc complet" />
                <StatCard icon="fa-circle-check"        iconBg="bg-emerald-50"   iconColor="text-emerald-600" value={stats.operational}  label="Opérationnelles"    sub="En service" />
                <StatCard icon="fa-circle-xmark"        iconBg="bg-rose-50"      iconColor="text-rose-600"    value={stats.panne}        label="En Panne"           sub={stats.panne > 0 ? 'Action requise' : 'Aucune alerte'} />
                <StatCard icon="fa-screwdriver-wrench"  iconBg="bg-amber-50"     iconColor="text-amber-600"   value={stats.maintenance}  label="Maintenance"        sub="En cours" />
            </div>

            {/* ── Search + Filter Bar ── */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 mb-6 flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                    <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" aria-hidden="true"></i>
                    <input
                        type="text"
                        placeholder="Rechercher une machine ou un emplacement..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 placeholder-slate-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/10 focus:bg-white transition-all"
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            <i className="fa-solid fa-xmark text-xs" aria-hidden="true"></i>
                        </button>
                    )}
                </div>

                {/* Filter pills */}
                <div className="flex items-center gap-2 flex-wrap">
                    {FILTERS.map(f => (
                        <button
                            key={f.key}
                            onClick={() => setFilter(f.key)}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                                filter === f.key
                                    ? 'bg-green-700 text-white border-green-700 shadow-lg shadow-green-700/20'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700'
                            }`}
                        >
                            {f.label}
                            <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                                filter === f.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                            }`}>
                                {f.count}
                            </span>
                        </button>
                    ))}

                    {/* Separator */}
                    <div className="w-px h-6 bg-slate-200 mx-1 hidden lg:block" />

                    {/* View toggle */}
                    <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
                        <button
                            onClick={() => setView('grid')}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${view === 'grid' ? 'bg-white shadow-sm text-green-700' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <i className="fa-solid fa-grip text-sm" aria-hidden="true"></i>
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${view === 'list' ? 'bg-white shadow-sm text-green-700' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <i className="fa-solid fa-list text-sm" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* ── Results count ── */}
            {!loading && (
                <p className="text-xs text-slate-400 font-medium mb-4 px-1">
                    <span className="text-slate-700 font-bold">{filtered.length}</span> machine{filtered.length !== 1 ? 's' : ''} trouvée{filtered.length !== 1 ? 's' : ''}
                    {search && <span> pour "<span className="text-green-700">{search}</span>"</span>}
                </p>
            )}

            {/* ── Content ── */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                    <div className="relative">
                        <i className="fa-solid fa-spinner fa-spin fa-2x text-green-600" aria-hidden="true"></i>
                    </div>
                    <p className="text-slate-500 font-medium text-sm">Chargement du parc machines…</p>
                </div>

            ) : filtered.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center shadow-sm">
                    <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                        <i className="fa-solid fa-industry text-4xl text-slate-300" aria-hidden="true"></i>
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">
                        {search ? 'Aucun résultat trouvé' : 'Aucune machine assignée'}
                    </h3>
                    <p className="text-slate-400 text-sm max-w-xs mx-auto">
                        {search
                            ? 'Essayez avec un autre terme de recherche ou changez le filtre.'
                            : 'Aucun équipement ne vous est assigné pour le moment.'}
                    </p>
                    {search && (
                        <button onClick={() => { setSearch(''); setFilter('tous'); }} className="mt-4 px-4 py-2 bg-green-700 text-white text-sm font-bold rounded-xl hover:bg-green-800 transition-colors">
                            Réinitialiser
                        </button>
                    )}
                </div>

            ) : view === 'grid' ? (
                /* Grid view */
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {filtered.map(machine => (
                        <MachineCard
                            key={machine.id}
                            machine={machine}
                            onClick={() => navigate(`/tech/machines/${machine.id}`)}
                        />
                    ))}
                </div>

            ) : (
                /* List view */
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    {/* Table header */}
                    <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <div className="col-span-4">Machine</div>
                        <div className="col-span-3">Emplacement</div>
                        <div className="col-span-2 text-center">Statut</div>
                        <div className="col-span-2">État</div>
                        <div className="col-span-1 text-right">Action</div>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {filtered.map(machine => {
                            const s = getStatus(machine.statut);
                            return (
                                <div
                                    key={machine.id}
                                    onClick={() => navigate(`/tech/machines/${machine.id}`)}
                                    className="grid grid-cols-12 gap-4 px-6 py-4 hover:bg-slate-50/70 cursor-pointer transition-colors items-center group"
                                >
                                    <div className="col-span-4 flex items-center gap-3">
                                        <div className={`w-2 h-10 rounded-full flex-shrink-0 ${s.topBar}`} />
                                        <div>
                                            <p className="text-sm font-bold text-slate-800 group-hover:text-green-700 transition-colors">{machine.nom}</p>
                                            <p className="text-xs text-slate-400 font-mono">#{String(machine.id).padStart(3,'0')}</p>
                                        </div>
                                    </div>
                                    <div className="col-span-3 flex items-center gap-1.5 text-sm text-slate-500">
                                        <i className="fa-solid fa-location-dot text-xs text-slate-400" aria-hidden="true"></i>
                                        <span className="truncate">{machine.emplacement}</span>
                                    </div>
                                    <div className="col-span-2 flex justify-center">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${s.badge}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${s.dotPulse ? 'animate-pulse' : ''}`} />
                                            {s.label}
                                        </span>
                                    </div>
                                    <div className="col-span-2 flex items-center gap-1">
                                        <i className={`fa-solid ${s.icon} text-xs ${s.iconColor}`} aria-hidden="true"></i>
                                        <span className={`text-xs font-semibold ${s.textColor}`}>{s.text}</span>
                                    </div>
                                    <div className="col-span-1 flex justify-end">
                                        <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-green-600 flex items-center justify-center transition-all">
                                            <i className="fa-solid fa-arrow-right text-xs text-slate-400 group-hover:text-white transition-colors" aria-hidden="true"></i>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TechMachinesList;
