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
