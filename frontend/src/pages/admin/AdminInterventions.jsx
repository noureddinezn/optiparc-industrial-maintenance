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
