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
