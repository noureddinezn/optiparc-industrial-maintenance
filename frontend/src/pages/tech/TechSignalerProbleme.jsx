import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const TechSignalerProbleme = () => {
    const navigate = useNavigate();
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        machine_id: '',
        panne_type: 'Panne mécanique',
        message: ''
    });

    useEffect(() => {
        // Fetch assigned machines to populate the dropdown
        const fetchMachines = async () => {
            try {
                const response = await api.get('/machines');
                setMachines(response.data);
                if (response.data.length > 0) {
                    setFormData(prev => ({ ...prev, machine_id: response.data[0].id }));
                }
            } catch (error) {
                console.error("Erreur chargement machines", error);
                setMachines([]);
            }
        };
        fetchMachines();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const userId = localStorage.getItem('user_id') || 1;
            
            // Création d'une intervention
            await api.post('/interventions', {
                machine_id: formData.machine_id,
                user_id: userId,
                type: 'corrective',
                priorite: 'Urgent',
                description: `[${formData.panne_type}] ${formData.message}`,
                statut: 'en_attente'
            });
            alert("Intervention signalée avec succès. Elle a été ajoutée à votre liste.");
            navigate('/tech/interventions');
        } catch (error) {
            console.error("Erreur lors du signalement", error);
            alert("Erreur lors de la création de l'intervention");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto min-h-[80vh] pb-12">
            <div className="bg-white rounded-3xl shadow-xl shadow-rose-500/5 border border-rose-100 overflow-hidden">
                <div className="bg-rose-50 p-6 md:p-8 border-b border-rose-100 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                        <i className="fa-solid fa-exclamation-triangle w-8 h-8 text-rose-500"  ></i>
                    </div>
                    <h1 className="text-2xl font-extrabold text-rose-900 tracking-tight">Signaler une Urgence</h1>
                    <p className="text-rose-600/80 text-sm mt-2 max-w-md">
                        Déclarez une panne physique. Cela générera automatiquement une <strong>Intervention</strong> en attente.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Machine concernée</label>
                        <select 
                            name="machine_id"
                            value={formData.machine_id}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-colors appearance-none"
                            required
                        >
                            <option value="" disabled>Sélectionnez une machine...</option>
                            {machines.map(m => (
                                <option key={m.id} value={m.id}>{m.nom}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Type de problème</label>
                            <select 
                                name="panne_type"
                                value={formData.panne_type}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-colors"
                            >
                                <option value="Panne mécanique">Panne mécanique</option>
                                <option value="Fuite de fluide">Fuite de fluide</option>
                                <option value="Problème électrique">Problème électrique</option>
                                <option value="Bruit anormal">Bruit anormal</option>
                                <option value="Surchauffe">Surchauffe</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">Description du problème</label>
                        <textarea 
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows="4"
                            placeholder="Décrivez ce que vous observez (ex: Fuite d'huile au niveau du compresseur principal...)"
                            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-colors resize-none"
                            required
                        ></textarea>
                    </div>

                    <div className="pt-4 flex gap-4">
                        <button 
                            type="button" 
                            onClick={() => navigate(-1)}
                            className="flex-1 py-3.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                        >
                            Annuler
                        </button>
                        <button 
                            type="submit"
                            disabled={loading}
                            className={`flex-1 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-lg shadow-rose-500/30 transition-colors flex items-center justify-center gap-2 ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? (
                                <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
                            ) : (
                                <>
                                    <i className="fa-solid fa-paper-plane w-5 h-5"  ></i>
                                    Créer l'Intervention
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TechSignalerProbleme;
