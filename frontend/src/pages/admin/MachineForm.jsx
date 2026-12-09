import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

const MachineForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    nom: '',
    emplacement: '',
    statut: 'actif',
  });
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchMachine = async () => {
        try {
          const response = await api.get(`/machines/${id}`);
          setForm({
            nom: response.data.nom,
            emplacement: response.data.emplacement,
            statut: response.data.statut,
          });
        } catch (error) {
          console.error("Error fetching machine:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchMachine();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEdit) {
        await api.put(`/machines/${id}`, form);
      } else {
        const code_qr = `MAC-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
        await api.post('/machines', { ...form, code_qr });
      }
      navigate('/admin/machines');
    } catch (error) {
      console.error("Error saving machine:", error);
      alert("Erreur lors de l'enregistrement de la machine.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Chargement...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/machines')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
        >
          <i className="fa-solid fa-arrow-left" ></i>
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            <i className="fa-solid fa-microchip text-slate-400" ></i>
