import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminInterventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [machines, setMachines] = useState([]);
    const [technicians, setTechnicians] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    
    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newIntervention, setNewIntervention] = useState({
        machine_id: '',
        user_id: '',
        priorite: 'Normal',
        description: '',
        type: 'corrective' // default
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [intRes, machRes, usersRes] = await Promise.all([
                api.get('/interventions'),
                api.get('/machines'),
                api.get('/users')
            ]);
            // Ensure interventions are an array
            const intData = intRes.data.data ? intRes.data.data : intRes.data;
            setInterventions(Array.isArray(intData) ? intData : []);
            
            const machData = machRes.data.data ? machRes.data.data : machRes.data;
            setMachines(Array.isArray(machData) ? machData : []);
            
            const usersData = usersRes.data.data ? usersRes.data.data : usersRes.data;
            if (Array.isArray(usersData)) {
                setTechnicians(usersData.filter(u => u.role === 'technicien'));
            } else {
                setTechnicians([]);
            }
        } catch (error) {
            console.error("Erreur:", error);
            setInterventions([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateIntervention = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/interventions', newIntervention);
            setIsModalOpen(false);
            setNewIntervention({
                machine_id: '',
                user_id: '',
                priorite: 'Normal',
                description: '',
                type: 'corrective'
            });
            fetchData(); // Refresh list
        } catch (error) {
            console.error("Erreur lors de la création", error);
            alert("Erreur lors de la création de l'intervention");
        } finally {
            setSubmitting(false);
        }
    };

    const filtered = interventions.filter(i => {
        const matchesSearch = (i.machine?.nom || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                              (i.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'all' || i.statut === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const getStatusStyle = (statut) => {
        switch (statut) {
            case 'en_attente':
                return { badge: 'bg-amber-500/10 text-amber-600 border-amber-500/20', icon: 'fa-clock', dot: 'bg-amber-500' };
            case 'en_cours':
                return { badge: 'bg-blue-500/10 text-blue-600 border-blue-500/20', icon: 'fa-sync', dot: 'bg-blue-500', spin: true };
            case 'resolue':
            case 'terminee':
                return { badge: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20', icon: 'fa-check-circle', dot: 'bg-emerald-500' };
            default:
                return { badge: 'bg-slate-500/10 text-slate-600 border-slate-500/20', icon: 'fa-screwdriver-wrench', dot: 'bg-slate-500' };
        }
    };

    const stats = {
        total: interventions.length,
        enCours: interventions.filter(i => i.statut === 'en_cours').length,
        enAttente: interventions.filter(i => i.statut === 'en_attente').length,
    };

    return (
        <div className="max-w-7xl mx-auto pb-16 space-y-8 animate-in fade-in duration-500 relative">
            {/* Header section with Stats */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        <div className="p-2.5 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20">
                            <i className="fa-solid fa-screwdriver-wrench w-7 h-7 text-white"  ></i>
                        </div>
                        Gestion des Interventions
                    </h1>
                    <p className="text-slate-500 font-medium mt-3 text-lg">Supervisez l'ensemble des opérations de maintenance en temps réel.</p>
                </div>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all transform hover:-translate-y-0.5"
                >
                    <i className="fa-solid fa-plus" ></i> Nouvelle Intervention
                </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Interventions</h3>
                        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><i className="fa-solid fa-screwdriver-wrench w-5 h-5" ></i></div>
                    </div>
                    <p className="text-4xl font-black text-slate-800">{stats.total}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">En Cours</h3>
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><i className="fa-solid fa-sync w-5 h-5" ></i></div>
                    </div>
                    <p className="text-4xl font-black text-slate-800">{stats.enCours}</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">En Attente</h3>
                        <div className="p-2 bg-amber-100 text-amber-600 rounded-lg"><i className="fa-solid fa-clock w-5 h-5" ></i></div>
                    </div>
                    <p className="text-4xl font-black text-slate-800">{stats.enAttente}</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative w-full sm:max-w-md group">
                    <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors"  ></i>
                    <input 
                        type="text" placeholder="Rechercher une machine, une description..."
                        value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10"
                    />
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
                    <FilterButton label="Toutes" value="all" current={filterStatus} onClick={setFilterStatus} />
                    <FilterButton label="En attente" value="en_attente" current={filterStatus} onClick={setFilterStatus} />
                    <FilterButton label="En cours" value="en_cours" current={filterStatus} onClick={setFilterStatus} />
                    <FilterButton label="Terminées" value="terminee" current={filterStatus} onClick={setFilterStatus} />
                </div>
            </div>

            {/* Premium Data Grid */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/80 border-b border-slate-100">
                                <th className="px-8 py-5 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Intervention</th>
                                <th className="px-8 py-5 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Technicien</th>
                                <th className="px-8 py-5 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Priorité</th>
                                <th className="px-8 py-5 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Statut</th>
                                <th className="px-8 py-5 text-xs font-extrabold text-slate-400 uppercase tracking-wider">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr><td colSpan="5" className="p-12 text-center text-slate-400"><i className="fa-solid fa-spinner fa-spin fa-2x text-indigo-500 mx-auto mb-4 block" aria-hidden="true"></i>Chargement des données...</td></tr>
                            ) : filtered.length === 0 ? (
                                <tr><td colSpan="5" className="p-16 text-center text-slate-400 font-medium text-lg">Aucune intervention ne correspond à vos critères.</td></tr>
                            ) : filtered.map((inv) => {
                                const style = getStatusStyle(inv.statut);
                                
                                return (
                                    <tr key={inv.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-start gap-4">
                                                <div className="mt-1 p-2.5 rounded-xl bg-slate-100 text-slate-600 border border-slate-200 shadow-sm group-hover:scale-110 transition-transform">
                                                    <i className="fa-solid fa-screwdriver-wrench w-5 h-5"  ></i>
                                                </div>
                                                <div>
                                                    <p className="text-base font-bold text-slate-900">{inv.machine?.nom || 'Machine Inconnue'}</p>
                                                    <p className="text-sm text-slate-500 mt-1 max-w-md truncate">{inv.description}</p>
                                                    {inv.alerte && (
                                                        <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                                                            <i className="fa-solid fa-exclamation-triangle w-3 h-3"  ></i>
                                                            Suite à: {inv.alerte.type}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
                                                    {(inv.user?.name || 'Inconnu').substring(0,2).toUpperCase()}
                                                </div>
                                                <span className="text-sm font-semibold text-slate-700">{inv.user?.name || 'Non assigné'}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {inv.priorite === 'Urgent' ? (
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-rose-100 text-rose-700 border border-rose-200">Urgent</span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">Normal</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${style.badge} font-bold text-xs`}>
                                                <span className="relative flex h-2 w-2">
                                                    {style.spin && <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${style.dot}`}></span>}
                                                    <span className={`relative inline-flex rounded-full h-2 w-2 ${style.dot}`}></span>
                                                </span>
                                                {inv.statut.replace('_', ' ').toUpperCase()}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-semibold text-slate-500">
                                            {new Date(inv.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
                        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-2xl font-black text-slate-800">Nouvelle Intervention</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors bg-white p-2 rounded-full hover:bg-slate-100">
                                <i className="fa-solid fa-times w-6 h-6" ></i>
                            </button>
                        </div>
                        <div className="p-8 overflow-y-auto">
                            <form onSubmit={handleCreateIntervention} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Machine</label>
                                        <select 
                                            required
                                            value={newIntervention.machine_id}
                                            onChange={e => setNewIntervention({...newIntervention, machine_id: e.target.value})}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white outline-none focus:ring-4 focus:ring-indigo-500/10"
                                        >
                                            <option value="">Sélectionner une machine</option>
                                            {machines.map(m => (
                                                <option key={m.id} value={m.id}>{m.nom} - {m.emplacement}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700">Technicien</label>
                                        <select 
                                            required
                                            value={newIntervention.user_id}
                                            onChange={e => setNewIntervention({...newIntervention, user_id: e.target.value})}
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white outline-none focus:ring-4 focus:ring-indigo-500/10"
                                        >
                                            <option value="">Assigner un technicien</option>
                                            {technicians.map(t => (
                                                <option key={t.id} value={t.id}>{t.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Priorité</label>
                                    <div className="flex gap-4">
                                        <label className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${newIntervention.priorite === 'Normal' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'}`}>
                                            <input type="radio" name="priorite" value="Normal" className="hidden" 
                                                checked={newIntervention.priorite === 'Normal'} onChange={() => setNewIntervention({...newIntervention, priorite: 'Normal'})} />
                                            <span className="font-bold">Normale</span>
                                        </label>
                                        <label className={`flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${newIntervention.priorite === 'Urgent' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'}`}>
                                            <input type="radio" name="priorite" value="Urgent" className="hidden" 
                                                checked={newIntervention.priorite === 'Urgent'} onChange={() => setNewIntervention({...newIntervention, priorite: 'Urgent'})} />
                                            <span className="font-bold">Urgente</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Description</label>
                                    <textarea 
                                        required
                                        rows="4"
                                        value={newIntervention.description}
                                        onChange={e => setNewIntervention({...newIntervention, description: e.target.value})}
                                        placeholder="Détails de l'intervention à réaliser..."
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:border-indigo-500 focus:bg-white outline-none focus:ring-4 focus:ring-indigo-500/10 resize-none"
                                    ></textarea>
                                </div>
                                <div className="pt-4 flex justify-end gap-3">
                                    <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors">
                                        Annuler
                                    </button>
                                    <button type="submit" disabled={submitting} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-70">
                                        {submitting ? 'Création...' : 'Créer l\'intervention'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const FilterButton = ({ label, value, current, onClick }) => (
    <button 
        onClick={() => onClick(value)}
        className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
            current === value 
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20' 
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
        }`}
    >
        {label}
    </button>
);

export default AdminInterventions;
