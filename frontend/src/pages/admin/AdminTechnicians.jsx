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
          <i className="fa-solid fa-spinner fa-spin fa-2x text-emerald-600" aria-hidden="true"></i>
        </div>
      ) : techniciens.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
          <i className="fa-solid fa-user-tie text-4xl text-slate-300 mb-4" ></i>
          <p className="text-slate-500 font-medium">Aucun utilisateur n'est enregistré dans le système.</p>
          <button onClick={openAddModal} className="mt-4 text-emerald-600 font-semibold hover:underline">
            Ajouter un utilisateur
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Technicien
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Email
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Date de création
                </th>
                <th scope="col" className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {techniciens.map((tech) => (
                <tr key={tech.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 flex-shrink-0 bg-emerald-100 rounded-full flex items-center justify-center border border-emerald-200">
                        <span className="text-emerald-700 font-bold text-sm">
                          {tech.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-slate-900">{tech.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-600">{tech.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                      {tech.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {new Date(tech.created_at).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button 
                      onClick={() => { setSelectedTech(tech); setIsDetailsModalOpen(true); }}
                      className="text-sky-500 hover:text-sky-700 mr-4 transition-colors"
                      title="Voir Profil"
                    >
                      <i className="fa-solid fa-eye" ></i>
                    </button>
                    <button 
                      onClick={() => openEditModal(tech)}
                      className="text-amber-500 hover:text-amber-700 mr-4 transition-colors"
                      title="Modifier"
                    >
                      <i className="fa-solid fa-pen-to-square" ></i>
                    </button>
                    <button 
                      onClick={() => handleDelete(tech.id)}
                      className="text-rose-500 hover:text-rose-700 transition-colors"
                      title="Supprimer"
                    >
                      <i className="fa-solid fa-trash" ></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Ajout/Modification */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">
                {isEditing ? 'Modifier Utilisateur' : 'Nouvel Utilisateur'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <i className="fa-solid fa-xmark text-xl" ></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-sm rounded-lg">
                  {error}
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                <input 
                  type="text" required
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Adresse Email</label>
                <input 
                  type="email" required
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Rôle</label>
                <select 
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all bg-white"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="technicien">Technicien</option>
                  <option value="admin">Administrateur</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mot de passe {isEditing && <span className="text-slate-400 font-normal">(Laisser vide pour ne pas modifier)</span>}
                </label>
                <input 
                  type="password" required={!isEditing} minLength={6}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>

              <div className="pt-4">
                <button 
                  type="submit" disabled={submitting}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 text-white font-semibold rounded-xl shadow-sm transition-colors"
                >
                  {submitting ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Détails Profil */}
      {isDetailsModalOpen && selectedTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">Profil Utilisateur</h3>
              <button onClick={() => setIsDetailsModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <i className="fa-solid fa-xmark text-xl" ></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex flex-col items-center mb-6">
                 <div className="h-20 w-20 flex-shrink-0 bg-emerald-100 rounded-full flex items-center justify-center border-4 border-emerald-50 mb-4">
                    <span className="text-emerald-700 font-bold text-3xl">
                        {selectedTech.name.charAt(0).toUpperCase()}
                    </span>
                 </div>
                 <h2 className="text-xl font-bold text-slate-800">{selectedTech.name}</h2>
                 <span className="mt-2 px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-sky-100 text-sky-800 border border-sky-200">
                    {selectedTech.role}
                 </span>
              </div>
              
              <div className="space-y-5 bg-slate-50 p-5 rounded-xl border border-slate-100">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-100">
                        <i className="fa-solid fa-envelope text-emerald-500" ></i>
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Adresse Email</p>
                        <p className="text-sm font-semibold text-slate-800">{selectedTech.email}</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm border border-slate-100">
                        <i className="fa-solid fa-calendar-day text-emerald-500" ></i>
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">Membre depuis</p>
                        <p className="text-sm font-semibold text-slate-800">{new Date(selectedTech.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                 </div>
              </div>
              
              <div className="mt-6 flex justify-center">
                 <button onClick={() => setIsDetailsModalOpen(false)} className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors">
                    Fermer
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminTechnicians;
