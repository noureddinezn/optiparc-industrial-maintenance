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
            {isEdit ? 'Modifier la Machine' : 'Ajouter une Machine'}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {isEdit ? 'Mettez à jour les informations de cet équipement' : 'Enregistrez un nouvel équipement dans le système'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Nom de la machine</label>
              <input 
                type="text" required
                placeholder="Ex: Broyeur BK-04"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-slate-800"
                value={form.nom}
                onChange={(e) => setForm({...form, nom: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Emplacement</label>
              <input 
                type="text" required
                placeholder="Ex: Zone A — Ligne 2"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-slate-800"
                value={form.emplacement}
                onChange={(e) => setForm({...form, emplacement: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Statut initial</label>
              <select 
                className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-slate-800"
                value={form.statut}
                onChange={(e) => setForm({...form, statut: e.target.value})}
              >
                <option value="actif">Opérationnelle (Actif)</option>
                <option value="en_maintenance">En Maintenance</option>
                <option value="en_panne">En Panne (Défaut)</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
            <button 
              type="button"
              onClick={() => navigate('/admin/machines')}
              className="px-6 py-2.5 rounded-xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
            >
              Annuler
            </button>
            <button 
              type="submit" disabled={submitting}
              className="px-6 py-2.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 flex items-center gap-2 transition-colors shadow-sm"
            >
              <i className="fa-solid fa-save" ></i>
              {submitting ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MachineForm;
