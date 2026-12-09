import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const AdminTechnicians = () => {
  const [techniciens, setTechniciens] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTechId, setCurrentTechId] = useState(null);
  
  const [selectedTech, setSelectedTech] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'technicien'
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTechniciens();
  }, []);

  const fetchTechniciens = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users');
      setTechniciens(response.data);
    } catch (error) {
      console.error("Erreur de chargement des techniciens:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce technicien ?")) {
      try {
        await api.delete(`/users/${id}`);
        fetchTechniciens();
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Erreur lors de la suppression.");
      }
    }
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ name: '', email: '', password: '', role: 'technicien' });
    setError('');
    setIsModalOpen(true);
  };

  const openEditModal = (tech) => {
    setIsEditing(true);
    setCurrentTechId(tech.id);
    setFormData({ name: tech.name, email: tech.email, password: '', role: tech.role });
    setError('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      if (isEditing) {
        await api.put(`/users/${currentTechId}`, formData);
      } else {
        await api.post('/users', formData);
      }
      setIsModalOpen(false);
      fetchTechniciens();
    } catch (err) {
      console.error("Erreur d'enregistrement:", err);
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Une erreur s'est produite lors de l'enregistrement.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3">
            <i className="fa-solid fa-users text-emerald-600" ></i>
            Gestion des Utilisateurs
          </h1>
          <p className="text-slate-500 text-sm mt-1">Gérez les accès et comptes (Techniciens & Administrateurs).</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm transition-colors flex items-center gap-2"
        >
          <i className="fa-solid fa-plus" ></i>
          Nouvel Utilisateur
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
