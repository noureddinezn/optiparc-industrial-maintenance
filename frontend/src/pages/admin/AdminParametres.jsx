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
