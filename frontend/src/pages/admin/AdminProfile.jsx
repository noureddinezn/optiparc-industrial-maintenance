import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

const AdminProfile = () => {
    const [loading, setLoading] = useState(true);
    
    // Avatar states
    const [avatarUrl, setAvatarUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    // Edit Modal states
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editForm, setEditForm] = useState({ phone: '', password: '', password_confirmation: '' });
    const [isSaving, setIsSaving] = useState(false);

    // Dynamic admin data
    const [adminInfo, setAdminInfo] = useState({
        name: "",
        role: "Administrateur Système",
        email: "",
        phone: "",
        status: "Actif",
        skills: ["Gestion de Parc", "Supervision", "Sécurité"]
    });

    // Stats
    const [stats, setStats] = useState({
        totalMachines: 0,
        totalTechs: 0,
        activeAlerts: 0
    });

    const getInitials = (name) => {
        if (!name) return "AD";
        const parts = name.split(' ');
        if (parts.length >= 2) {
            return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    };

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                // In a real app, fetch from backend:
                // const userRes = await api.get('/user/profile');
                
                const simulatedUser = {
                    name: "Administrateur Principal",
                    role: "Direction Technique",
                    email: "admin@optiparc.ma",
                    phone: "+212 6 00 00 00 01",
                    status: "Actif",
                    skills: ["Administration", "Supervision Globale", "Gestion des Accès"]
                };
                setAdminInfo(simulatedUser);
                setEditForm(prev => ({ ...prev, phone: simulatedUser.phone }));
                setAvatarUrl(`https://ui-avatars.com/api/?name=${simulatedUser.name}&background=059669&color=fff&size=150`);

                // Fetch real stats to show in profile
                const [machinesRes, usersRes, alertesRes] = await Promise.all([
                    api.get('/machines'),
                    api.get('/users'),
                    api.get('/alertes/non-resolues')
                ]);

                setStats({
                    totalMachines: machinesRes.data.length || 0,
                    totalTechs: usersRes.data.filter(u => u.role === 'technicien').length || 0,
                    activeAlerts: alertesRes.data.length || 0
                });

            } catch (error) {
                console.error("Error fetching profile data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, []);

    const handleAvatarClick = () => {
        if (fileInputRef.current && !isUploading) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const objectUrl = URL.createObjectURL(file);
        setAvatarUrl(objectUrl);
        setIsUploading(true);

        try {
            // Simulate upload
            await new Promise(resolve => setTimeout(resolve, 1500));
        } catch (error) {
            alert("Erreur lors de la mise à jour de l'avatar.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            // Simulate network request
            await new Promise(resolve => setTimeout(resolve, 1000));
            setAdminInfo(prev => ({ ...prev, phone: editForm.phone }));
            setIsEditModalOpen(false);
            alert("Profil mis à jour avec succès.");
        } catch (error) {
            console.error(error);
            alert("Erreur lors de la mise à jour du profil.");
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-slate-500">
                <i className="fa-solid fa-spinner fa-spin fa-2x text-emerald-600" aria-hidden="true"></i>
                <p className="font-medium">Chargement du profil administrateur...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 relative">
            <div className="max-w-5xl mx-auto space-y-8">
                
                {/* ── 1. Sleek Profile Header ── */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
                    <div className="h-32 bg-gradient-to-r from-slate-900 to-emerald-900 absolute top-0 w-full z-0"></div>
                    
                    <button 
                        onClick={() => setIsEditModalOpen(true)}
                        className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                    >
                        <i className="fa-solid fa-pen-to-square w-4 h-4"  ></i> <span className="hidden sm:inline">Modifier le Profil</span>
                    </button>

                    <div className="relative z-10 px-6 sm:px-10 pt-16 pb-8 flex flex-col sm:flex-row sm:items-end gap-6">
                        <div className="relative group cursor-pointer flex-shrink-0" onClick={handleAvatarClick}>
                            <div className="h-28 w-28 rounded-full border-4 border-white bg-emerald-100 shadow-md overflow-hidden relative flex items-center justify-center">
                                <span className="absolute text-3xl font-bold text-emerald-600">
                                    {getInitials(adminInfo.name)}
                                </span>
                                {avatarUrl && (
                                    <img 
                                        src={avatarUrl} 
                                        alt={adminInfo.name} 
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isUploading ? 'opacity-50' : 'opacity-100'}`} 
                                        onError={(e) => e.target.style.display = 'none'}
                                    />
                                )}
                                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <i className="fa-solid fa-camera w-8 h-8 text-white"  ></i>
                                </div>
                                {isUploading && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-10">
                                        <i className="fa-solid fa-spinner fa-spin fa-lg text-emerald-600" aria-hidden="true"></i>
                                    </div>
                                )}
                            </div>
                            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
                            
                            <span className="absolute bottom-2 right-2 flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
                            </span>
                        </div>

                        <div className="flex-1 w-full">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                                        {adminInfo.name}
                                        <i className="fa-solid fa-shield-halved w-7 h-7 text-emerald-600"  ></i>
                                    </h1>
                                    <p className="text-lg font-medium text-slate-500 mt-1">{adminInfo.role}</p>
                                </div>
                                <div className="flex flex-col gap-2 text-sm text-slate-600 font-medium bg-slate-50 p-3 rounded-xl border border-slate-100 w-full sm:w-auto">
                                    <div className="flex items-center gap-2"><i className="fa-solid fa-envelope w-4 h-4 text-emerald-600"  ></i> <span className="truncate">{adminInfo.email}</span></div>
                                    <div className="flex items-center gap-2"><i className="fa-solid fa-phone w-4 h-4 text-emerald-600"  ></i> {adminInfo.phone}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="px-6 sm:px-10 pb-8 border-t border-slate-100 pt-6 bg-slate-50/50">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                            <i className="fa-solid fa-shield-halved w-4 h-4"  ></i> Accès & Autorisations
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {adminInfo.skills.map((skill, index) => (
                                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── 2. Admin KPIs ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div className="flex items-center gap-3 text-slate-500 mb-2">
                            <i className="fa-solid fa-microchip w-5 h-5 text-emerald-500"  ></i>
                            <h3 className="font-semibold text-sm">Machines Supervisées</h3>
                        </div>
                        <p className="text-3xl font-black text-slate-800">{stats.totalMachines}</p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div className="flex items-center gap-3 text-slate-500 mb-2">
                            <i className="fa-solid fa-users w-5 h-5 text-indigo-500"  ></i>
                            <h3 className="font-semibold text-sm">Techniciens Actifs</h3>
                        </div>
                        <p className="text-3xl font-black text-slate-800">{stats.totalTechs}</p>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-2xl p-5 shadow-sm border border-emerald-900 flex flex-col justify-between text-white relative overflow-hidden">
                        <div className="absolute -right-4 -bottom-4 opacity-10 transition-transform duration-500 hover:scale-110">
                            <i className="fa-solid fa-bell w-32 h-32"  ></i>
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-medium text-emerald-100 text-sm mb-1">Alertes Critiques</h3>
                            <div className="flex items-end gap-1">
                                <p className="text-4xl font-black">{stats.activeAlerts}</p>
                                <span className="text-lg font-bold text-emerald-300 mb-1">en attente</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* ── 3. Activités ── */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
                    <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                        <i className="fa-solid fa-clock w-6 h-6 text-emerald-600"  ></i>
                        Journal d'Activité Récent
                    </h2>
                    <div className="text-center py-8 text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                        <p>L'historique des actions de l'administrateur apparaîtra ici.</p>
                    </div>
                </div>
            </div>

            {/* ── 4. Edit Profile Modal ── */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm transition-opacity">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                            <h3 className="text-lg font-bold text-slate-900">Modifier le Profil Administrateur</h3>
                            <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <i className="fa-solid fa-xmark w-6 h-6"  ></i>
                            </button>
                        </div>
                        
                        <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Numéro de Téléphone</label>
                                <input 
                                    type="text" 
                                    className="w-full bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                                    value={editForm.phone}
                                    onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Nouveau Mot de Passe (Optionnel)</label>
                                <input 
                                    type="password" 
                                    className="w-full bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                                    placeholder="Laissez vide pour conserver l'actuel"
                                    value={editForm.password}
                                    onChange={(e) => setEditForm({...editForm, password: e.target.value})}
                                />
                            </div>
                            
                            <div className="mt-8 flex gap-3">
                                <button 
                                    type="button" 
                                    onClick={() => setIsEditModalOpen(false)}
                                    className="flex-1 px-4 py-2.5 text-sm font-bold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={isSaving}
                                    className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-70 flex justify-center items-center gap-2"
                                >
                                    {isSaving && <i className="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>}
                                    Enregistrer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProfile;
