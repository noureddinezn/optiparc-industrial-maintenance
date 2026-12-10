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
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-2.5 rounded-lg text-slate-500">
                        <i className="fa-solid fa-microchip" ></i>
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{machine.nom}</p>
                        <p className="text-xs text-slate-400 font-mono">ID: {machine.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{machine.emplacement}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                      machine.statut === 'actif' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                      machine.statut === 'en_maintenance' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                      'bg-rose-100 text-rose-700 border border-rose-200'
                    }`}>
                      {machine.statut.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => navigate(`/admin/machines/${machine.id}/qr`)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Générer QR Code"
                      >
                        <i className="fa-solid fa-qrcode" ></i>
                      </button>
                      <button 
                        onClick={() => navigate(`/admin/machines/${machine.id}/edit`)}
                        className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <i className="fa-solid fa-pen" ></i>
                      </button>
                      <button 
                        onClick={() => handleDelete(machine.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <i className="fa-solid fa-trash" ></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {machines.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center">
                      <i className="fa-solid fa-microchip text-4xl text-slate-300 mb-3" ></i>
                      <p>Aucune machine trouvée dans le système.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MachinesList;
