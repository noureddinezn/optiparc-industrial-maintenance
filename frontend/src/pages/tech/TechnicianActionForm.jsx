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
