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

            {loading ? (
                <div className="flex justify-center p-12">
                    <i className="fa-solid fa-spinner fa-spin fa-2x text-rose-500" aria-hidden="true"></i>
                </div>
            ) : filteredAlertes.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
                    <i className="fa-solid fa-shield-halved w-16 h-16 text-emerald-400 mx-auto mb-4"  ></i>
                    <h3 className="text-xl font-bold text-slate-800">Aucune Alerte</h3>
                    <p className="text-slate-500 mt-2">Le parc fonctionne normalement sans aucune déviation.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredAlertes.map((alerte) => (
                        <div key={alerte.id} className={`bg-white rounded-2xl shadow-sm border p-6 relative overflow-hidden transition-shadow hover:shadow-md ${alerte.statut !== 'resolue' ? 'border-rose-200' : 'border-slate-200 opacity-75'}`}>
                            {alerte.statut !== 'resolue' && (
                                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                    <i className="fa-solid fa-fire w-32 h-32 text-rose-500"  ></i>
                                </div>
                            )}
                            
                            <div className="flex justify-between items-start relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className={`p-3 rounded-xl ${alerte.statut !== 'resolue' ? (alerte.niveau === 'critique' ? 'bg-rose-50' : 'bg-amber-50') : 'bg-slate-50'}`}>
                                        {getIcon(alerte.niveau)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 capitalize">Alerte {alerte.niveau}</h3>
                                        <p className="text-sm font-bold text-slate-500">{alerte.machine?.nom || 'Machine'}</p>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-slate-400">{new Date(alerte.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                            </div>

                            <div className="mt-4 mb-6 relative z-10">
                                <p className="text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 text-sm font-medium">
                                    {alerte.message}
                                </p>
                            </div>

                            <div className="flex justify-end relative z-10">
                                {alerte.statut !== 'resolue' ? (
                                    <button onClick={() => markAsResolved(alerte.id)} className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm shadow-rose-600/20">
                                        Acquitter (Marquer Résolu)
                                    </button>
                                ) : (
                                    <span className="text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 border border-emerald-100">
                                        <i className="fa-solid fa-shield-halved w-5 h-5"  ></i>
                                        Alerte Levée
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminAlertes;
