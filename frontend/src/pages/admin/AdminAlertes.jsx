import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminAlertes = () => {
    const [alertes, setAlertes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // 'all', 'resolues', 'non-resolues'

    useEffect(() => {
        fetchAlertes();
    }, []);

    const fetchAlertes = async () => {
        try {
            setLoading(true);
            const response = await api.get('/alertes');
            setAlertes(response.data);
        } catch (error) {
            console.error("Erreur chargement alertes:", error);
            setAlertes([]);
        } finally {
            setLoading(false);
        }
    };

    const markAsResolved = async (id) => {
        try {
            await api.patch(`/alertes/${id}/resoudre`);
            fetchAlertes();
        } catch (error) {
            console.error("Erreur de résolution", error);
            setAlertes(alertes.map(a => a.id === id ? { ...a, statut: 'resolue' } : a));
        }
    };

    const filteredAlertes = alertes.filter(a => {
        if (filter === 'resolues') return a.statut === 'resolue';
        if (filter === 'non-resolues') return a.statut !== 'resolue';
        return true;
    });

    const getIcon = (niveau) => {
        if (niveau === 'critique') return <i className="fa-solid fa-fire w-6 h-6 text-rose-500"  ></i>;
        return <i className="fa-solid fa-exclamation-triangle w-6 h-6 text-amber-500"  ></i>;
    };

    return (
        <div className="max-w-7xl mx-auto bg-slate-50 min-h-[80vh]">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
                        <i className="fa-solid fa-bell w-8 h-8 text-rose-500"  ></i>
                        Centre d'Alertes
                    </h1>
                    <p className="text-slate-500 font-medium mt-2">Monitorez les déviations des machines en temps réel.</p>
                </div>
                <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-1">
                    <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'all' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}>Toutes</button>
                    <button onClick={() => setFilter('non-resolues')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'non-resolues' ? 'bg-rose-50 text-rose-600' : 'text-slate-500 hover:text-slate-700'}`}>Actives</button>
                    <button onClick={() => setFilter('resolues')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === 'resolues' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}>Résolues</button>
                </div>
            </div>
