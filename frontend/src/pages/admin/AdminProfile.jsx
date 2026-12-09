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
