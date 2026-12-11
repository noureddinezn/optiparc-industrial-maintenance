import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const TechInterventions = () => {
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modal state for completing intervention
    const [isCompleteModalOpen, setIsCompleteModalOpen] = useState(false);
    const [selectedInterventionId, setSelectedInterventionId] = useState(null);
    const [compteRendu, setCompteRendu] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const techId = localStorage.getItem('user_id') || 1;

    useEffect(() => {
        fetchInterventions();
    }, []);

    const fetchInterventions = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/interventions/technicien/${techId}`);
            // Extract the 'data' array from the paginated response
            const responseData = response.data.data ? response.data.data : response.data;
            setInterventions(Array.isArray(responseData) ? responseData : []);
        } catch (error) {
            console.error("Erreur chargement:", error);
            setInterventions([]);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus, compteRenduText = null) => {
        try {
            await api.patch(`/interventions/${id}/statut`, { statut: newStatus, compte_rendu: compteRenduText });
            fetchInterventions();
        } catch (error) {
            console.error("Erreur de mise à jour:", error);
            alert("Erreur lors de la mise à jour de l'intervention");
        }
    };

    const handleOpenCompleteModal = (id) => {
        setSelectedInterventionId(id);
        setCompteRendu('');
        setIsCompleteModalOpen(true);
    };

    const handleCompleteIntervention = async (e) => {
        e.preventDefault();
        if (!compteRendu.trim()) {
            alert("Le compte-rendu est obligatoire pour terminer une intervention.");
            return;
        }
        
        setSubmitting(true);
        try {
            await updateStatus(selectedInterventionId, 'terminee', compteRendu);
            setIsCompleteModalOpen(false);
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusUI = (statut) => {
        switch (statut) {
            case 'en_attente':
                return { icon: 'fa-clock', color: 'text-amber-500', bg: 'bg-amber-500', border: 'border-amber-200', text: 'En Attente', gradient: 'from-amber-50 to-orange-50' };
            case 'en_cours':
                return { icon: 'fa-sync', color: 'text-sky-500', bg: 'bg-sky-500', border: 'border-sky-200', text: 'En Cours', spin: true, gradient: 'from-sky-50 to-blue-50' };
            case 'terminee':
            case 'resolue':
                return { icon: 'fa-check-circle', color: 'text-emerald-500', bg: 'bg-emerald-500', border: 'border-emerald-200', text: 'Terminée', gradient: 'from-emerald-50 to-teal-50' };
            default:
                return { icon: 'fa-wrench', color: 'text-slate-500', bg: 'bg-slate-500', border: 'border-slate-200', text: 'Inconnu', gradient: 'from-slate-50 to-gray-50' };
        }
    };

    return (
        <div className="max-w-5xl mx-auto pb-16 animate-in fade-in zoom-in-95 duration-500">
            <div className="mb-10 text-center sm:text-left">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Mes Interventions</h1>
                <p className="text-slate-500 text-lg mt-2 font-medium">Gérez vos tâches de maintenance assignées et mettez à jour leur statut.</p>
            </div>

            {loading ? (
                <div className="flex justify-center p-20">
                    <i className="fa-solid fa-spinner fa-spin fa-2x text-sky-500" aria-hidden="true"></i>
                </div>
            ) : interventions.length === 0 ? (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-12 text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                            <i className="fa-solid fa-check-circle w-12 h-12"  ></i>
                        </div>
                        <h2 className="text-2xl font-black text-slate-800 mb-2">Aucune intervention en cours !</h2>
                        <p className="text-slate-500 text-lg">Vous êtes à jour dans vos tâches. Bon travail !</p>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    {/* Colonne: En attente */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b-2 border-amber-500/20">
                            <h2 className="font-bold text-slate-700 flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-amber-500"></span> À Faire
                            </h2>
                            <span className="bg-slate-100 text-slate-600 font-bold px-2.5 py-0.5 rounded-full text-xs">
                                {interventions.filter(i => i.statut === 'en_attente').length}
                            </span>
                        </div>
                        {interventions.filter(i => i.statut === 'en_attente').map(inv => (
                            <InterventionCard 
                                key={inv.id} 
                                inv={inv} 
                                ui={getStatusUI(inv.statut)} 
                                onUpdate={updateStatus} 
                                onComplete={() => handleOpenCompleteModal(inv.id)}
                            />
                        ))}
                    </div>

                    {/* Colonne: En cours */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b-2 border-sky-500/20">
                            <h2 className="font-bold text-slate-700 flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-sky-500 animate-pulse"></span> En Cours
                            </h2>
                            <span className="bg-slate-100 text-slate-600 font-bold px-2.5 py-0.5 rounded-full text-xs">
                                {interventions.filter(i => i.statut === 'en_cours').length}
                            </span>
                        </div>
                        {interventions.filter(i => i.statut === 'en_cours').map(inv => (
                            <InterventionCard 
                                key={inv.id} 
                                inv={inv} 
                                ui={getStatusUI(inv.statut)} 
                                onUpdate={updateStatus} 
                                onComplete={() => handleOpenCompleteModal(inv.id)}
                            />
                        ))}
                    </div>

                    {/* Colonne: Terminée */}
                    <div className="space-y-4">
                        <div className="flex items-center justify-between pb-2 border-b-2 border-emerald-500/20">
                            <h2 className="font-bold text-slate-700 flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-emerald-500"></span> Terminées
                            </h2>
                            <span className="bg-slate-100 text-slate-600 font-bold px-2.5 py-0.5 rounded-full text-xs">
                                {interventions.filter(i => i.statut === 'terminee' || i.statut === 'resolue').length}
                            </span>
                        </div>
                        {interventions.filter(i => i.statut === 'terminee' || i.statut === 'resolue').map(inv => (
                            <InterventionCard 
                                key={inv.id} 
                                inv={inv} 
                                ui={getStatusUI(inv.statut)} 
                                onUpdate={updateStatus} 
                                onComplete={() => handleOpenCompleteModal(inv.id)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Complete Intervention Modal */}
            {isCompleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-xl font-black text-slate-800">Clôturer l'Intervention</h2>
                            <button onClick={() => setIsCompleteModalOpen(false)} className="text-slate-400 hover:text-slate-600 transition-colors bg-white p-2 rounded-full hover:bg-slate-100">
                                <i className="fa-solid fa-times w-5 h-5" ></i>
                            </button>
                        </div>
                        <div className="p-6">
                            <form onSubmit={handleCompleteIntervention} className="space-y-5">
