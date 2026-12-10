import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const MachinesList = () => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchMachines = async () => {
    try {
      const response = await api.get('/machines');
      setMachines(response.data);
    } catch (error) {
      console.error("Error fetching machines:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette machine ?")) {
      try {
        await api.delete(`/machines/${id}`);
        fetchMachines();
      } catch (error) {
        console.error("Error deleting machine:", error);
      }
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Chargement des machines...</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des Machines</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez vos équipements et générez leurs codes QR</p>
        </div>
        <button 
          onClick={() => navigate('/admin/machines/new')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors"
        >
          <i className="fa-solid fa-plus" ></i> Nouvelle Machine
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Machine</th>
                <th className="px-6 py-4 font-semibold">Emplacement</th>
                <th className="px-6 py-4 font-semibold">Statut</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {machines.map(machine => (
                <tr key={machine.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
