import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const TechnicianActionForm = () => {
    const userId = localStorage.getItem('user_id') || 1;
    const { id } = useParams(); // Machine ID from URL
    const navigate = useNavigate();
    const [machine, setMachine] = useState(null);
    const [activeTab, setActiveTab] = useState('mesure'); // 'mesure' or 'fault'
    const [submitting, setSubmitting] = useState(false);

    // Form States
    const [mesureForm, setMesureForm] = useState({ temperature: '', vibration: '' });
    const [faultForm, setFaultForm] = useState({ description: '', type: 'corrective' });

    useEffect(() => {
        const fetchMachine = async () => {
            try {
                // Fetching machine details to display its name
                const response = await api.get(`/machines/${id}`);
                setMachine(response.data);
            } catch (error) {
                console.error("Machine non trouvée");
            }
        };
        fetchMachine();
    }, [id]);

    const handleMesureSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/mesures', {
                machine_id: id,
                ...mesureForm
            });
            alert("Mesure enregistrée avec succès !");
            navigate('/tech/profile');
        } catch (error) {
            console.error("Erreur mesure:", error);
            alert("Erreur lors de l'enregistrement.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleFaultSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/interventions/report', {
                machine_id: id,
                user_id: userId, // Assuming user is logged in
                type: faultForm.type,
                description: faultForm.description
            });
            alert("Défaut signalé ! La machine est maintenant marquée en panne.");
            navigate('/tech/profile');
        } catch (error) {
            console.error("Erreur signalement:", error);
            alert("Erreur lors du signalement.");
        } finally {
            setSubmitting(false);
        }
    };

    if (!machine) return <div className="p-8 text-center text-slate-500">Recherche de la machine...</div>;

    return (
        <div className="max-w-md mx-auto bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="bg-indigo-600 px-6 py-8 rounded-b-3xl text-white shadow-md">
                <p className="text-indigo-200 text-sm font-medium uppercase tracking-wider mb-1">Équipement Identifié</p>
                <h1 className="text-2xl font-bold">{machine.nom}</h1>
                <p className="text-indigo-100 text-sm mt-1 flex items-center gap-2">
                    <i className="fa-solid fa-bolt w-4 h-4"  ></i> {machine.emplacement}
                </p>
            </div>

            <div className="px-4 -mt-6 pb-20">
                {/* Custom Tab Bar */}
                <div className="flex bg-white rounded-xl shadow-sm p-1 border border-slate-100">
                    <button 
                        onClick={() => setActiveTab('mesure')}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-colors ${activeTab === 'mesure' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500'}`}
                    >
                        <i className="fa-solid fa-chart-simple w-5 h-5"  ></i> Mesure
                    </button>
                    <button 
                        onClick={() => setActiveTab('fault')}
                        className={`flex-1 py-2.5 text-sm font-bold rounded-lg flex items-center justify-center gap-2 transition-colors ${activeTab === 'fault' ? 'bg-rose-50 text-rose-700' : 'text-slate-500'}`}
                    >
                        <i className="fa-solid fa-exclamation-triangle w-5 h-5"  ></i> Défaut
                    </button>
                </div>

                <div className="mt-6 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    {/* MESURE FORM */}
                    {activeTab === 'mesure' && (
                        <form onSubmit={handleMesureSubmit} className="space-y-4 animate-in fade-in duration-300">
                            <h2 className="text-lg font-bold text-slate-800 mb-4">Relevé Télémétrique</h2>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Température (°C)</label>
                                <input 
                                    type="number" step="0.1" required
                                    className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                    value={mesureForm.temperature}
                                    onChange={(e) => setMesureForm({...mesureForm, temperature: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Vibration (mm/s) - Optionnel</label>
                                <input 
                                    type="number" step="0.1"
                                    className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none"
                                    value={mesureForm.vibration}
                                    onChange={(e) => setMesureForm({...mesureForm, vibration: e.target.value})}
                                />
                            </div>
                            <button 
                                type="submit" disabled={submitting}
                                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors"
                            >
                                <i className="fa-solid fa-check-circle w-6 h-6"  ></i>
                                {submitting ? 'Enregistrement...' : 'Valider la mesure'}
                            </button>
                        </form>
                    )}

                    {/* FAULT FORM */}
                    {activeTab === 'fault' && (
                        <form onSubmit={handleFaultSubmit} className="space-y-4 animate-in fade-in duration-300">
                            <h2 className="text-lg font-bold text-rose-700 mb-4">Signaler une Panne</h2>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Type d'intervention</label>
                                <select 
                                    className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-all outline-none"
                                    value={faultForm.type}
                                    onChange={(e) => setFaultForm({...faultForm, type: e.target.value})}
                                >
                                    <option value="corrective">Maintenance Corrective</option>
                                    <option value="preventive">Maintenance Préventive</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Description du problème</label>
                                <textarea 
                                    required rows="4"
                                    placeholder="Décrivez les symptômes observés..."
                                    className="w-full bg-slate-50 px-4 py-3 rounded-xl border border-slate-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 transition-all outline-none resize-none"
                                    value={faultForm.description}
                                    onChange={(e) => setFaultForm({...faultForm, description: e.target.value})}
                                />
                            </div>
                            <button 
                                type="submit" disabled={submitting}
                                className="w-full mt-6 bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm transition-colors"
                            >
                                <i className="fa-solid fa-exclamation-triangle w-6 h-6"  ></i>
                                {submitting ? 'Envoi...' : 'Déclarer la panne'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TechnicianActionForm;
