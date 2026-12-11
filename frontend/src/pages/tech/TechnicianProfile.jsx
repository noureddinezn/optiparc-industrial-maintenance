import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

const TechnicianProfile = ({ userId = 1 }) => {
    const [interventions, setInterventions] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Avatar states
    const [avatarUrl, setAvatarUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    // Edit Modal states
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editForm, setEditForm] = useState({ phone: '', password: '', password_confirmation: '' });
    const [isSaving, setIsSaving] = useState(false);

    // Dynamic technician data
    const [techInfo, setTechInfo] = useState({
        name: "",
        role: "Maintenance Industrielle", // Default fallback
        email: "",
        phone: "",
        status: "En service",
        skills: ["Électricité", "Habilitation Niveau 3"]
    });

    // Helper: Extract Initials for Fallback
    const getInitials = (name) => {
        if (!name) return "UI";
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
                // 1. Fetch Technician Details (Adjust endpoint to your Laravel routes)
                // const userRes = await api.get(`/users/${userId}`);
                // setTechInfo(userRes.data);
                
                // For demonstration if no backend is wired yet:
                const simulatedUser = {
                    name: "Ahmed Bennani",
                    role: "Maintenance Industrielle",
                    email: "ahmed.bennani@optiparc.ma",
                    phone: "+212 6 12 34 56 78",
                    status: "En service",
                    skills: ["Électricité Haute Tension", "Mécanique", "Niveau 3"]
                };
                setTechInfo(simulatedUser);
                setEditForm(prev => ({ ...prev, phone: simulatedUser.phone }));

                // Set Avatar fallback
                setAvatarUrl(`https://ui-avatars.com/api/?name=${simulatedUser.name}&background=4f46e5&color=fff&size=150`);

                // 2. Fetch Interventions Timeline & KPIs
                const intRes = await api.get(`/interventions/technicien/${userId}`);
                setInterventions(intRes.data);

            } catch (error) {
                console.error("Error fetching profile data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, [userId]);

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

        const formData = new FormData();
        formData.append('avatar', file);

        try {
            // await api.post(`/users/${userId}/avatar`, formData, {
            //     headers: { 'Content-Type': 'multipart/form-data' }
            // });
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
            // Validation logic here if needed
            // await api.put(`/users/${userId}/profile`, { phone: editForm.phone, password: editForm.password });
            
            // Simulate network request
            await new Promise(resolve => setTimeout(resolve, 1000));
            setTechInfo(prev => ({ ...prev, phone: editForm.phone }));
            setIsEditModalOpen(false);
            alert("Profil mis à jour avec succès.");
        } catch (error) {
            console.error(error);
            alert("Erreur lors de la mise à jour du profil.");
        } finally {
            setIsSaving(false);
        }
    };

    // Calculate KPIs
    const totalInterventions = interventions.length;
    const enCours = interventions.filter(i => i.statut === 'en_cours' || i.statut === 'en_attente').length;
    const terminees = interventions.filter(i => i.statut === 'termine').length;
    const resolutionRate = totalInterventions > 0 ? Math.round((terminees / totalInterventions) * 100) : 0;

    if (loading) return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-slate-500">
                <i className="fa-solid fa-spinner fa-spin fa-2x text-indigo-600" aria-hidden="true"></i>
                <p className="font-medium">Chargement du profil...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50/50 pb-20 relative">
            <div className="h-6 bg-slate-900 lg:hidden"></div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                
                {/* ── 1. Sleek Profile Header ── */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden relative">
                    <div className="h-32 bg-gradient-to-r from-slate-800 to-indigo-900 absolute top-0 w-full z-0"></div>
                    
                    {/* Edit Profile Button */}
                    <button 
                        onClick={() => setIsEditModalOpen(true)}
                        className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                    >
                        <i className="fa-solid fa-pen-to-square w-4 h-4"  ></i> <span className="hidden sm:inline">Modifier le Profil</span>
                    </button>

                    <div className="relative z-10 px-6 sm:px-10 pt-16 pb-8 flex flex-col sm:flex-row sm:items-end gap-6">
                        {/* Interactive Avatar */}
                        <div className="relative group cursor-pointer flex-shrink-0" onClick={handleAvatarClick}>
                            <div className="h-28 w-28 rounded-full border-4 border-white bg-indigo-100 shadow-md overflow-hidden relative flex items-center justify-center">
                                {/* Fallback text if image fails or is empty, properly centered */}
                                <span className="absolute text-3xl font-bold text-indigo-400">
                                    {getInitials(techInfo.name)}
                                </span>
                                
                                {avatarUrl && (
                                    <img 
                                        src={avatarUrl} 
                                        alt={techInfo.name} 
                                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${isUploading ? 'opacity-50' : 'opacity-100'}`} 
                                        onError={(e) => e.target.style.display = 'none'} // Hide broken images to show initials
                                    />
                                )}
                                
                                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <i className="fa-solid fa-camera w-8 h-8 text-white"  ></i>
                                </div>
                                {isUploading && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-white/30 backdrop-blur-sm z-10">
                                        <i className="fa-solid fa-spinner fa-spin fa-lg text-indigo-600" aria-hidden="true"></i>
                                    </div>
                                )}
                            </div>
                            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
                            
                            {/* Pulsing Status Badge */}
                            <span className="absolute bottom-2 right-2 flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
                            </span>
                        </div>

                        {/* Info */}
                        <div className="flex-1 w-full">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                <div>
                                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                                        {techInfo.name}
                                        <i className="fa-solid fa-certificate w-7 h-7 text-indigo-500"  ></i>
                                    </h1>
                                    <p className="text-lg font-medium text-slate-500 mt-1">{techInfo.role}</p>
                                </div>
                                <div className="flex flex-col gap-2 text-sm text-slate-600 font-medium bg-slate-50 p-3 rounded-xl border border-slate-100 w-full sm:w-auto">
                                    <div className="flex items-center gap-2"><i className="fa-solid fa-envelope w-4 h-4 text-indigo-500"  ></i> <span className="truncate">{techInfo.email}</span></div>
                                    <div className="flex items-center gap-2"><i className="fa-solid fa-phone w-4 h-4 text-indigo-500"  ></i> {techInfo.phone}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Skills Badges */}
                    <div className="px-6 sm:px-10 pb-8 border-t border-slate-100 pt-6 bg-slate-50/50">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
                            <i className="fa-solid fa-graduation-cap w-4 h-4"  ></i> Certifications & Compétences
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {techInfo.skills.map((skill, index) => (
                                <span key={index} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-sm transition-colors hover:bg-indigo-100">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── 2. KPIs & Stats Grid ── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div className="flex items-center gap-3 text-slate-500 mb-2">
                            <i className="fa-solid fa-screwdriver-wrench w-5 h-5 text-indigo-500"  ></i>
                            <h3 className="font-semibold text-sm">Total Missions</h3>
                        </div>
                        <p className="text-3xl font-black text-slate-800">{totalInterventions}</p>
                    </div>

                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div className="flex items-center gap-3 text-slate-500 mb-2">
                            <i className="fa-solid fa-rotate w-5 h-5 text-amber-500" aria-hidden="true"></i>
                            <h3 className="font-semibold text-sm">En Cours</h3>
                        </div>
                        <p className="text-3xl font-black text-slate-800">{enCours}</p>
                    </div>
