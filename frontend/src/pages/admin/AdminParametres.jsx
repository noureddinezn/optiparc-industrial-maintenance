import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminParametres = () => {
    const [activeTab, setActiveTab] = useState('seuils');
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(false);
    const [savingId, setSavingId] = useState(null);
    const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

    useEffect(() => {
        if (activeTab === 'seuils') {
            fetchMachinesAndRegles();
        }
    }, [activeTab]);

    const fetchMachinesAndRegles = async () => {
        try {
            setLoading(true);
            const response = await api.get('/machines');
            setMachines(response.data);
        } catch (error) {
            console.error("Erreur de chargement des machines:", error);
            setMachines([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSeuilChange = (machineId, type, value) => {
        setMachines(machines.map(m => {
            if (m.id === machineId) {
                const rules = [...(m.regles || [])];
                const ruleIndex = rules.findIndex(r => r.type_mesure === type);
                if (ruleIndex >= 0) {
                    rules[ruleIndex] = { ...rules[ruleIndex], seuil_max: value };
                } else {
                    rules.push({ type_mesure: type, seuil_max: value });
                }
                return { ...m, regles: rules };
            }
            return m;
        }));
    };

    const saveMachineRules = async (machine) => {
        setSavingId(machine.id);
        try {
            const rules = machine.regles || [];
            for (const rule of rules) {
                if (rule.id) {
                    // Existing rule — update via PUT
                    await api.put(`/regles/${rule.id}`, {
                        machine_id: machine.id,
                        type_mesure: rule.type_mesure,
                        seuil_max: Number(rule.seuil_max),
                        seuil_min: rule.seuil_min != null ? Number(rule.seuil_min) : undefined
                    });
                } else {
                    // New rule — create via POST
                    await api.post('/regles', {
                        machine_id: machine.id,
                        type_mesure: rule.type_mesure,
                        seuil_max: Number(rule.seuil_max)
                    });
                }
            }
            // Re-fetch to get updated regles with server-assigned IDs
            await fetchMachinesAndRegles();
        } catch (error) {
            console.error("Erreur sauvegarde regles", error);
        } finally {
            setSavingId(null);
        }
    };

    const tabs = [
        { id: 'seuils', name: 'Règles & Seuils', icon: 'fa-sliders', desc: 'Limites et alertes' },
        { id: 'securite', name: 'Sécurité & Accès', icon: 'fa-shield-halved', desc: 'Mots de passe et 2FA' },
    ];

    return (
        <div className="max-w-6xl mx-auto min-h-[80vh] flex flex-col md:flex-row gap-6 md:gap-8 pb-12">
            
            {/* ── SIDEBAR NAVIGATION ── */}
            <div className="w-full md:w-72 flex-shrink-0 space-y-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                            <i className="fa-solid fa-cog w-5 h-5" ></i>
                        </div>
                        Paramètres
                    </h1>
                    <p className="text-slate-500 text-sm mt-2 ml-1">Configuration globale du système</p>
                </div>

                <nav className="flex flex-col gap-2">
                    {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300 border ${
                                    isActive 
                                    ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl shadow-emerald-600/20' 
                                    : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-200 hover:bg-emerald-50/50 hover:shadow-md'
                                }`}
                            >
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                                }`}>
                                    <i className={`fa-solid ${tab.icon} w-4 h-4`}></i>
                                </div>
                                <div>
                                    <p className={`font-bold text-sm ${isActive ? 'text-white' : 'text-slate-800'}`}>{tab.name}</p>
                                    <p className={`text-xs mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>{tab.desc}</p>
                                </div>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* ── CONTENT AREA ── */}
            <div className="flex-1">
                {activeTab === 'seuils' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 fade-in">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 text-white relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <i className="fa-solid fa-sliders w-32 h-32 transform rotate-12" ></i>
                                </div>
                                <div className="relative z-10">
                                    <h2 className="text-2xl font-black mb-2">Règles et Seuils d'Alerte</h2>
                                    <p className="text-slate-400 text-sm max-w-lg">
                                        Définissez les limites critiques (température et pression) pour déclencher automatiquement des alertes sur vos équipements.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="p-8">
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                                        <i className="fa-solid fa-spinner fa-spin fa-2x text-emerald-500 mb-4" aria-hidden="true"></i>
                                        <p className="font-medium text-sm">Chargement des paramètres équipements...</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-5">
                                        {machines.map((machine) => {
                                            const tempRule = machine.regles?.find(r => r.type_mesure === 'temperature')?.seuil_max || '';
                                            const pressRule = machine.regles?.find(r => r.type_mesure === 'pression')?.seuil_max || '';
                                            const isSaving = savingId === machine.id;
                                            
                                            return (
                                                <div key={machine.id} className="group bg-white rounded-2xl p-5 border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
                                                    
                                                    <div className="flex items-center gap-4 min-w-[240px]">
                                                        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 group-hover:text-emerald-600 group-hover:bg-emerald-50 transition-colors">
                                                            <i className="fa-solid fa-microchip w-5 h-5" ></i>
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-slate-800 text-base">{machine.nom}</p>
                                                            <p className="text-xs text-slate-400 font-mono mt-0.5">ID: {machine.id}</p>
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 flex-1 justify-end">
                                                        <div className="relative w-full sm:w-32">
                                                            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                                                                <i className="fa-solid fa-temperature-half text-rose-500" ></i> Max Temp
                                                            </label>
                                                            <div className="relative">
                                                                <input 
                                                                    type="number" 
                                                                    value={tempRule}
                                                                    onChange={(e) => handleSeuilChange(machine.id, 'temperature', e.target.value)}
                                                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-8 py-2.5 text-sm font-mono font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all" 
                                                                    placeholder="ex: 80"
                                                                />
                                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">°C</span>
                                                            </div>
                                                        </div>

                                                        <div className="relative w-full sm:w-32">
                                                            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                                                                <i className="fa-solid fa-gauge-high text-blue-500" ></i> Max Press
                                                            </label>
                                                            <div className="relative">
                                                                <input 
                                                                    type="number" 
                                                                    value={pressRule}
                                                                    onChange={(e) => handleSeuilChange(machine.id, 'pression', e.target.value)}
                                                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-sm font-mono font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all" 
                                                                    placeholder="ex: 10"
                                                                />
                                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">Bar</span>
                                                            </div>
                                                        </div>

                                                        <div className="pt-5 sm:pt-6 w-full sm:w-auto">
                                                            <button 
                                                                onClick={() => saveMachineRules(machine)}
                                                                disabled={isSaving}
                                                                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                                                    isSaving 
                                                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                                                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-600/20'
                                                                }`}
                                                            >
                                                                {isSaving ? (
                                                                    <i className="fa-solid fa-spinner fa-spin w-4 h-4" aria-hidden="true"></i>
                                                                ) : (
                                                                    <>
                                                                        <i className="fa-solid fa-check w-3.5 h-3.5" ></i> Appliquer
                                                                    </>
                                                                )}
                                                            </button>
                                                        </div>
                                                    </div>

                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'securite' && (
                    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 fade-in">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-8 border-b border-slate-100">
                                <h2 className="text-xl font-bold text-slate-800 mb-1 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                        <i className="fa-solid fa-lock w-4 h-4" ></i>
                                    </div>
                                    Mots de passe et Authentification
                                </h2>
                                <p className="text-sm text-slate-500 ml-11">Renforcez la sécurité de votre compte administrateur.</p>
                            </div>
                            
                            <div className="p-8 flex flex-col lg:flex-row gap-12">
                                {/* Update Password */}
                                <div className="flex-1 space-y-5">
                                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Changer le mot de passe</h3>
                                    
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Mot de passe actuel</label>
                                        <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Nouveau mot de passe</label>
                                        <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all" />
                                    </div>
                                    <div className="pt-2">
                                        <button className="bg-slate-900 text-white hover:bg-emerald-600 px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-sm w-full sm:w-auto">
                                            Mettre à jour le mot de passe
                                        </button>
                                    </div>
                                </div>

                                {/* 2FA & Sessions */}
                                <div className="flex-1 space-y-8">
                                    {/* 2FA */}
                                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                                                    <i className="fa-solid fa-mobile-screen text-slate-400" ></i>
                                                    Authentification à 2 facteurs (2FA)
                                                </h3>
                                                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                                                    Protégez votre compte avec une étape de sécurité supplémentaire lors de la connexion.
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                                                className={`text-3xl transition-colors ${twoFactorEnabled ? 'text-emerald-500' : 'text-slate-300 hover:text-slate-400'}`}
                                            >
                                                <i className={`fa-solid ${twoFactorEnabled ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Sessions */}
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Sessions Actives</h3>
                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between p-4 rounded-xl border border-emerald-100 bg-emerald-50/50">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                        <i className="fa-solid fa-desktop" ></i>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-800">Windows 11 • Chrome</p>
                                                        <p className="text-xs text-emerald-600 font-medium mt-0.5">Session actuelle • Rabat, MA</p>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-white">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                                                        <i className="fa-solid fa-mobile-screen" ></i>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-700">iPhone 14 Pro • Safari</p>
                                                        <p className="text-xs text-slate-400 mt-0.5">Dernière activité il y a 2 jours</p>
                                                    </div>
                                                </div>
                                                <button className="text-xs font-bold text-rose-500 hover:text-rose-700 px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors">
                                                    Déconnecter
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminParametres;
