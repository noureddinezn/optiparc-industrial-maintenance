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
