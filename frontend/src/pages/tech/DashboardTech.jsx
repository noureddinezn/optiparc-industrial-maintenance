import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import ocpLogo from '../../assets/ocp.png';


const STATUS_MAP = {
    en_attente: { label: 'En Attente', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500' },
    en_cours:   { label: 'En Cours',   bg: 'bg-sky-50',   text: 'text-sky-700',   border: 'border-sky-200',   dot: 'bg-sky-500'   },
    terminee:   { label: 'Terminée',   bg: 'bg-emerald-50',text: 'text-emerald-700',border:'border-emerald-200',dot:'bg-emerald-500'},
    resolue:    { label: 'Résolue',    bg: 'bg-emerald-50',text: 'text-emerald-700',border:'border-emerald-200',dot:'bg-emerald-500'},
};

const MOCK_INTERVENTIONS = [
    { id:101, machine_id:3, priorite:'Urgent', statut:'en_attente', description:'Remplacement roulement principal — surchauffe moteur détectée', created_at: new Date().toISOString(), machine: { nom:'Convoyeur B', emplacement:'Ligne Production 2' } },
    { id:102, machine_id:4, priorite:'Normal', statut:'en_attente', description:'Maintenance préventive — graissage roulements et vérification courroies', created_at: new Date(Date.now()-3600000).toISOString(), machine: { nom:'Moteur Broyeur', emplacement:'Zone Broyage' } },
    { id:103, machine_id:1, priorite:'Urgent', statut:'en_cours', description:'Vibrations excessives pompe principale — capteurs IoT alertés', created_at: new Date(Date.now()-7200000).toISOString(), machine: { nom:'Moteur Pompe Principal', emplacement:'Zone Lavage' } },
    { id:104, machine_id:2, priorite:'Normal', statut:'en_cours', description:'Contrôle mensuel compresseur — test pression et filtres', created_at: new Date(Date.now()-86400000).toISOString(), machine: { nom:'Compresseur Air 1', emplacement:'Atelier Mécanique' } },
    { id:105, machine_id:5, priorite:'Normal', statut:'terminee', description:'Nettoyage filtres ventilateur — RAS', created_at: new Date(Date.now()-172800000).toISOString(), machine: { nom:'Ventilateur Extraction', emplacement:'Toit Usine' } },
];
const MOCK_STATS = { urgences:2, en_attente:4, en_cours:3, resolues:18, machines_total:6, machines_actives:4 };


const DashboardTech = () => {
    const navigate = useNavigate();
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(MOCK_STATS);

    const userId   = localStorage.getItem('user_id')   || 1;
    const userName = localStorage.getItem('user_name') || 'Technicien';
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

    useEffect(() => {
        const fetch = async () => {
            try {
                const res = await api.get('/tech/dashboard-data/' + userId);
                const { stats: s, interventions_prioritaires: ip } = res.data;
                setInterventions(ip || []);
                setStats({ urgences: s?.alertes_critiques||0, en_attente:(ip||[]).filter(i=>i.status?.toLowerCase()==='en attente').length, en_cours:(ip||[]).filter(i=>i.status?.toLowerCase()==='en cours').length, resolues: s?.mes_interventions||0, machines_total: s?.machines_responsabilite?.total||6, machines_actives: (s?.machines_responsabilite?.total||6)-(s?.machines_responsabilite?.en_alerte||0) });
            } catch {
                try {
                    const res = await api.get('/interventions/technicien/' + userId);
                    const d = res.data.data ?? res.data;
                    setInterventions(d.filter(i=>i.statut!=='termine'));
                    setStats({ urgences: d.filter(i=>i.statut==='en_attente').length, en_attente: d.filter(i=>i.statut==='en_attente').length, en_cours: d.filter(i=>i.statut==='en_cours').length, resolues: d.filter(i=>['termine','terminee','resolue'].includes(i.statut)).length, machines_total:6, machines_actives:4 });
                } catch { setInterventions(MOCK_INTERVENTIONS); setStats(MOCK_STATS); }
            } finally { setLoading(false); }
        };
        fetch();
    }, [userId]);

    if (loading) return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
                <i className="fa-solid fa-spinner fa-spin fa-2x text-green-600" aria-hidden="true"></i>
                <p className="text-slate-500 font-medium text-sm animate-pulse">Chargement du tableau de bord...</p>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col gap-7 max-w-[1600px] mx-auto pb-16">

          
            <div className="relative overflow-hidden rounded-3xl shadow-2xl"
                style={{ background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 50%, #0f172a 100%)' }}>

              
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-green-500/20 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-400/15 rounded-full blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-green-600/10 rounded-full blur-2xl" />

              
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage:'repeating-linear-gradient(0deg,transparent,transparent 31px,rgba(255,255,255,.3) 31px,rgba(255,255,255,.3) 32px),repeating-linear-gradient(90deg,transparent,transparent 31px,rgba(255,255,255,.3) 31px,rgba(255,255,255,.3) 32px)' }} />

               
                <div className="absolute right-0 top-0 bottom-0 flex items-center justify-end pr-8 pointer-events-none select-none">
                    <img
                        src={ocpLogo}
                        alt=""
                        aria-hidden="true"
                        className="w-64 h-64 object-contain opacity-[0.06] scale-110"
                        style={{ filter: 'brightness(0) invert(1)' }}
                    />
                </div>

                <div className="relative z-10 p-8 lg:p-10">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">

                      
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                </span>
                                <span className="text-green-400 text-xs font-bold uppercase tracking-[0.2em]">En service · Équipe du matin</span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                                {greeting},<br />
                                <span style={{ background:'linear-gradient(90deg, #34d399, #38bdf8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                                    {userName}
                                </span>
                            </h1>
                            <p className="text-slate-400 mt-3 text-base max-w-lg leading-relaxed">
                                Voici votre tableau de bord en temps réel — activité, alertes et équipements sous supervision.
                            </p>
                        </div>

                      
                        <div className="flex items-center gap-4 flex-shrink-0">
                            <div className="hidden sm:block text-right">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">Aujourd'hui</p>
                                <p className="text-sm text-slate-300 font-semibold">
                                    {new Date().toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long' })}
                                </p>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    {new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' })}
                                </p>
                            </div>
                            <div className="w-px h-12 bg-white/10 hidden sm:block" />
                            <button
                                onClick={() => navigate('/tech/scanner')}
                                className="group flex items-center gap-2.5 px-5 py-3 rounded-2xl font-bold text-sm text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-green-500/30"
                                style={{ background:'linear-gradient(135deg, #059669, #10b981)' }}
                            >
                                <i className="fa-solid fa-qrcode text-base group-hover:rotate-12 transition-transform duration-300" aria-hidden="true"></i>
                                Scanner QR
                            </button>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { label:'Alertes', value: stats.urgences, icon:'fa-triangle-exclamation', color:'text-rose-400', note: stats.urgences>0?'Critique':'RAS' },
                            { label:'En Attente', value: stats.en_attente, icon:'fa-hourglass-half', color:'text-amber-400', note:'À démarrer' },
                            { label:'En Cours', value: stats.en_cours, icon:'fa-gear fa-spin', color:'text-sky-400', note:'Actives' },
                            { label:'Résolues', value: stats.resolues, icon:'fa-circle-check', color:'text-green-400', note:'Ce mois' },
                        ].map(s => (
                            <div key={s.label} className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                                    <i className={`fa-solid ${s.icon} text-sm ${s.color}`} aria-hidden="true"></i>
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-white leading-none">{s.value}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{s.label} · <span className="text-slate-500">{s.note}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

          
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

              
                <div className="xl:col-span-4 space-y-5">

            
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-1 h-5 bg-green-600 rounded-full" />
                            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">Actions Rapides</h2>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon:'fa-qrcode', label:'Scanner', sub:'Identifier', path:'/tech/scanner', gradient:'from-indigo-500 to-purple-600' },
                                { icon:'fa-triangle-exclamation', label:'Signaler', sub:'Alerte urgente', path:'/tech/signaler', gradient:'from-rose-500 to-pink-600' },
                                { icon:'fa-industry', label:'Machines', sub:`${stats.machines_actives}/${stats.machines_total} actives`, path:'/tech/machines', gradient:'from-sky-500 to-blue-600' },
                                { icon:'fa-screwdriver-wrench', label:'Interventions', sub:'Mes tâches', path:'/tech/interventions', gradient:'from-emerald-500 to-green-600' },
                            ].map(a => (
                                <button
                                    key={a.path}
                                    onClick={() => navigate(a.path)}
                                    className="group relative overflow-hidden rounded-2xl p-4 text-left shadow-sm border border-slate-100 bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-br ${a.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                    <div className="relative z-10">
                                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            <i className={`fa-solid ${a.icon} text-white text-base`} aria-hidden="true"></i>
                                        </div>
                                        <p className="text-sm font-bold text-slate-800 group-hover:text-white transition-colors">{a.label}</p>
                                        <p className="text-xs text-slate-400 group-hover:text-white/80 transition-colors mt-0.5">{a.sub}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                  
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                                    <i className="fa-solid fa-shield-halved text-green-600 text-sm" aria-hidden="true"></i>
                                </div>
                                <h3 className="text-sm font-bold text-slate-800">État du Système</h3>
                            </div>
                            <span className="text-[10px] font-bold text-green-600 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full uppercase tracking-wide">Live</span>
                        </div>
                        <div className="space-y-4">
                            {[
                                { label:'Machines Actives', value:`${stats.machines_actives}/${stats.machines_total}`, pct: Math.round((stats.machines_actives/stats.machines_total)*100), color:'bg-green-500', track:'bg-green-100' },
                                { label:'Alertes Traitées', value:'94%', pct:94, color:'bg-sky-500', track:'bg-sky-100' },
                                { label:'Temps Réponse', value:'12 min', pct:76, color:'bg-amber-400', track:'bg-amber-100' },
                            ].map(r => (
                                <div key={r.label}>
                                    <div className="flex justify-between text-xs mb-2">
                                        <span className="font-semibold text-slate-600">{r.label}</span>
                                        <span className="font-black text-slate-800">{r.value}</span>
                                    </div>
                                    <div className={`h-2 w-full ${r.track} rounded-full overflow-hidden`}>
                                        <div className={`h-full ${r.color} rounded-full transition-all duration-1000`} style={{ width:`${r.pct}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { icon:'fa-circle-check', bg:'bg-emerald-600', value: stats.resolues, label:'Résolues', sub:'ce mois' },
                            { icon:'fa-industry', bg:'bg-slate-800', value: stats.machines_total, label:'Machines', sub:'total parc' },
                        ].map(k => (
                            <div key={k.label} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${k.bg} flex items-center justify-center flex-shrink-0`}>
                                    <i className={`fa-solid ${k.icon} text-white text-base`} aria-hidden="true"></i>
                                </div>
                                <div>
                                    <p className="text-xl font-black text-slate-900">{k.value}</p>
                                    <p className="text-xs text-slate-500 font-semibold leading-tight">{k.label}<br /><span className="text-slate-400 font-normal">{k.sub}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="xl:col-span-8">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="w-1 h-5 bg-indigo-600 rounded-full" />
                            <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">Interventions Prioritaires</h2>
                        </div>
                        <button
                            onClick={() => navigate('/tech/interventions')}
                            className="group flex items-center gap-1.5 text-xs font-bold text-indigo-600 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition-colors"
                        >
                            Voir tout
                            <i className="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true"></i>
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        {interventions.length === 0 ? (
                            <EmptyState />
                        ) : (
                            <>
                                
                                <div className="hidden lg:grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <div className="col-span-4">Machine</div>
                                    <div className="col-span-3">Description</div>
                                    <div className="col-span-1 text-center">Priorité</div>
                                    <div className="col-span-2 text-center">Statut</div>
                                    <div className="col-span-1">Date</div>
                                    <div className="col-span-1 text-right">Action</div>
                                </div>
                                <div className="divide-y divide-slate-50">
                                    {interventions.map((inv, idx) => (
                                        <InterventionRow key={inv.id} inv={inv} idx={idx} navigate={navigate} />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const InterventionRow = ({ inv, idx, navigate }) => {
    const s   = STATUS_MAP[inv.statut] ?? STATUS_MAP.en_attente;
    const urgent = inv.priorite === 'Urgent' || inv.priority === 'Urgent';

    return (
        <div
            className="group grid grid-cols-1 lg:grid-cols-12 gap-3 px-5 py-4 hover:bg-slate-50/80 transition-all duration-200 cursor-pointer items-center"
            style={{ animationDelay:`${idx*50}ms` }}
            onClick={() => navigate(`/tech/machines/${inv.machine_id}`)}
        >
            {/* Machine */}
            <div className="lg:col-span-4 flex items-center gap-3">
                <div className={`w-1.5 h-10 rounded-full flex-shrink-0 ${urgent ? 'bg-rose-500' : 'bg-slate-300'}`} />
                <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-700 transition-colors truncate">
                        {inv.machine?.nom ?? `Machine #${inv.machine_id}`}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <i className="fa-solid fa-location-dot text-[9px]" aria-hidden="true"></i>
                        <span className="truncate">{inv.machine?.emplacement ?? '—'}</span>
                    </p>
                </div>
            </div>

            <div className="lg:col-span-3">
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{inv.description}</p>
            </div>

            <div className="lg:col-span-1 flex justify-center">
                {urgent ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-black uppercase">
                        <i className="fa-solid fa-bolt text-[8px]" aria-hidden="true"></i>Urgent
                    </span>
                ) : (
                    <span className="inline-flex items-center px-2 py-1 rounded-lg bg-slate-100 text-slate-500 border border-slate-200 text-[10px] font-bold uppercase">
                        Normal
                    </span>
                )}
            </div>

            <div className="lg:col-span-2 flex justify-center">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${s.bg} ${s.text} ${s.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${inv.statut==='en_cours'?'animate-pulse':''}`} />
                    {s.label}
                </span>
            </div>

            <div className="lg:col-span-1 text-xs text-slate-400 font-medium">
                {new Date(inv.created_at).toLocaleDateString('fr-FR', { day:'2-digit', month:'short' })}
            </div>

      
            <div className="lg:col-span-1 flex justify-end">
                <button
                    onClick={e => { e.stopPropagation(); navigate(`/tech/machines/${inv.machine_id}/action`); }}
                    className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-indigo-600 flex items-center justify-center transition-all duration-300 flex-shrink-0"
                >
                    <i className="fa-solid fa-arrow-right text-xs text-slate-400 group-hover:text-white transition-colors" aria-hidden="true"></i>
                </button>
            </div>
        </div>
    );
};


const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-20 text-center px-6">
        <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-5 shadow-inner">
            <i className="fa-solid fa-circle-check text-4xl text-green-500" aria-hidden="true"></i>
        </div>
        <h3 className="text-xl font-black text-slate-800 mb-2">Tout est à jour !</h3>
        <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
            Aucune intervention prioritaire en attente. Excellent travail, continuez comme ça !
        </p>
    </div>
);

export default DashboardTech;
