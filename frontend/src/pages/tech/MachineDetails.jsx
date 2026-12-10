import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const statusConfig = {
  'actif': { label: 'Opérationnelle', bg: 'bg-emerald-100', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  'en_maintenance': { label: 'En Maintenance', bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500' },
  'en_panne': { label: 'En Panne', bg: 'bg-rose-100', text: 'text-rose-700', dot: 'bg-rose-500' }
};

const MachineDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [machine, setMachine] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [isTelemetryModalOpen, setTelemetryModalOpen] = useState(false);
  const [isFaultModalOpen, setFaultModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form states
  const [telemetryForm, setTelemetryForm] = useState({ temperature: '', pression: '', vibration: '' });
  const [faultForm, setFaultForm] = useState({ message: '', niveau: 'Urgent' });

  useEffect(() => {
    const fetchMachine = async () => {
      try {
        const response = await api.get(`/machines/${id}/details`);
        setMachine(response.data);
      } catch (error) {
        console.error("Error fetching machine details, using mock data for demo:", error);
        
        // Mock data for UI preview
        setMachine({
          id: id,
          nom: 'Moteur Principal ' + id,
          emplacement: 'Zone de Production B',
          statut: 'en_maintenance',
          regles: [
            { type_mesure: 'temperature', seuil_max: 85 },
            { type_mesure: 'vibration', seuil_max: 40 },
            { type_mesure: 'darat', seuil_min: 1400, seuil_max: 1600 }
          ],
          mesures: [
            {
              id: 1,
              temperature: 88.5,
              pression: 42.0,
              darat: 1350,
              vibration: 12.5,
              created_at: new Date().toISOString()
            },
            {
              id: 2,
              temperature: 82.0,
              pression: 38.0,
              darat: 1450,
              vibration: 10.0,
              created_at: new Date(Date.now() - 3600000).toISOString()
            }
          ],
          alertes: [
            {
              id: 1,
              message: "Température critique dépassée — seuil 85°C atteint (88.5°C)",
              created_at: new Date().toISOString()
            },
            {
              id: 2,
              message: "Darat (RPM) trop bas par rapport à l'optimal (1350 RPM)",
              created_at: new Date(Date.now() - 1800000).toISOString()
            }
          ],
          interventions: [
            {
              id: 1,
              description: "Vérification des capteurs de température",
              statut: "en_cours",
              created_at: new Date().toISOString()
            }
          ]
        });
      } finally {
        setLoading(false);
      }
    };
    fetchMachine();
  }, [id]);

  const handleTelemetrySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/machines/${id}/telemetry`, telemetryForm);
      // Reload machine to get new data
      const response = await api.get(`/machines/${id}/details`);
      setMachine(response.data);
      setTelemetryModalOpen(false);
      setTelemetryForm({ temperature: '', pression: '', vibration: '' });
    } catch (error) {
      console.error("Error submitting telemetry:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFaultSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/machines/${id}/faults`, faultForm);
      // Reload machine
      const response = await api.get(`/machines/${id}/details`);
      setMachine(response.data);
      setFaultModalOpen(false);
      setFaultForm({ message: '', niveau: 'Urgent' });
    } catch (error) {
      console.error("Error submitting fault:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-slate-500 flex flex-col items-center gap-3">
          <i className="fa-solid fa-spinner fa-spin fa-2x text-emerald-600" aria-hidden="true"></i>
          <p>Chargement des données machine...</p>
        </div>
      </div>
    );
  }

  if (!machine) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-bold text-slate-800">Machine non trouvée</h2>
        <button onClick={() => navigate('/tech')} className="mt-4 text-emerald-600 hover:underline">
          Retour au tableau de bord
        </button>
      </div>
    );
  }

  const currentStatus = statusConfig[machine.statut] || statusConfig['en_panne'];
  const latestMesure = machine.mesures?.length > 0 ? machine.mesures[0] : null;
  const tempValue = latestMesure ? latestMesure.temperature : 0;
  const pressureValue = latestMesure ? (latestMesure.pression || 0) : 0;
  const daratValue = latestMesure ? (latestMesure.darat || 0) : 0;
  
  // Read thresholds from machine.regles if available
  const tempRegle = machine.regles?.find(r => r.type_mesure === 'temperature');
  const pressureRegle = machine.regles?.find(r => r.type_mesure === 'vibration' || r.type_mesure === 'pression');
  const daratRegle = machine.regles?.find(r => r.type_mesure === 'darat');
  
  const tempMax = tempRegle?.seuil_max || 100;
  const pressureMax = pressureRegle?.seuil_max || 50;
  const daratMax = daratRegle?.seuil_max || 3000;
  
  const tempPercentage = Math.min((tempValue / tempMax) * 100, 100);
  const pressurePercentage = Math.min((pressureValue / pressureMax) * 100, 100);
  const daratPercentage = Math.min((daratValue / daratMax) * 100, 100);

  return (
    <div className="max-w-6xl mx-auto pb-12">
      {/* ── Header ── */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/tech')}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
          >
            <i className="fa-solid fa-arrow-left" ></i>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <i className="fa-solid fa-microchip text-slate-400" ></i>
              {machine.nom}
            </h1>
            <p className="text-sm text-slate-500 mt-1 flex items-center gap-1.5">
              <i className="fa-solid fa-location-dot text-slate-400 text-xs" ></i>
              {machine.emplacement}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold ${currentStatus.bg} ${currentStatus.text}`}>
            <span className={`h-2 w-2 rounded-full ${currentStatus.dot} animate-pulse`} />
            {currentStatus.label}
          </span>
          <button 
            onClick={() => setFaultModalOpen(true)}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-colors flex items-center gap-2"
          >
            <i className="fa-solid fa-triangle-exclamation" ></i>
            Signaler
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ── Left Column: Metrics ── */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Gauges Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-800">Métriques en temps réel</h2>
              <button 
                onClick={() => setTelemetryModalOpen(true)}
                className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
              >
                <i className="fa-solid fa-plus text-xs" ></i>
                Nouvelle Mesure
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Temperature Gauge */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-600 font-medium flex items-center gap-2">
                    <i className="fa-solid fa-temperature-half text-rose-500" ></i>
                    Température
                  </span>
                  <span className="text-xl font-black text-slate-800">{tempValue}°C</span>
                </div>
                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${tempPercentage > 80 ? 'bg-rose-500' : tempPercentage > 60 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${tempPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-right">Seuil: {tempMax}°C</p>
              </div>

              {/* Pressure Gauge */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-600 font-medium flex items-center gap-2">
                    <i className="fa-solid fa-gauge text-sky-500" ></i>
                    Pression
                  </span>
                  <span className="text-xl font-black text-slate-800">{pressureValue} Bar</span>
                </div>
                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${pressurePercentage > 80 ? 'bg-rose-500' : pressurePercentage > 60 ? 'bg-amber-500' : 'bg-sky-500'}`}
                    style={{ width: `${pressurePercentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-right">Seuil: {pressureMax} Bar</p>
              </div>

              {/* Darat Gauge */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-600 font-medium flex items-center gap-2">
                    <i className="fa-solid fa-clock-rotate-left text-indigo-500" ></i>
                    Darat (RPM)
                  </span>
                  <span className="text-xl font-black text-slate-800">{daratValue}</span>
                </div>
                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${daratPercentage > 95 ? 'bg-rose-500' : daratPercentage < 50 && daratValue > 0 ? 'bg-amber-500' : 'bg-indigo-500'}`}
                    style={{ width: `${daratPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2 text-right">
                  Optimal: {daratRegle?.seuil_min || 0} - {daratMax}
                </p>
              </div>
            </div>
          </div>

          {/* History / Measures */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left text-slate-400" ></i>
              Historique des Mesures
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="pb-3 font-medium">Date & Heure</th>
                    <th className="pb-3 font-medium">Température</th>
                    <th className="pb-3 font-medium">Pression</th>
                    <th className="pb-3 font-medium">Darat (RPM)</th>
                    <th className="pb-3 font-medium">Vibration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {machine.mesures?.map((m) => (
                    <tr key={m.id} className="text-slate-700 hover:bg-slate-50">
                      <td className="py-3">{new Date(m.created_at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}</td>
                      <td className="py-3"><span className="font-semibold">{m.temperature}°C</span></td>
                      <td className="py-3"><span className="font-semibold">{m.pression || '-'} Bar</span></td>
                      <td className="py-3"><span className="font-semibold text-indigo-600">{m.darat || '-'}</span></td>
                      <td className="py-3"><span className="font-semibold">{m.vibration || '-'} mm/s</span></td>
                    </tr>
                  ))}
                  {(!machine.mesures || machine.mesures.length === 0) && (
                    <tr><td colSpan="5" className="py-4 text-center text-slate-400">Aucune mesure enregistrée.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── Right Column: Alerts & Interventions ── */}
        <div className="space-y-6">
          
          {/* Active Alerts */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Alertes Ouvertes</h2>
            <div className="space-y-3">
              {machine.alertes?.map(alerte => (
                <div key={alerte.id} className="p-3 rounded-lg border border-rose-100 bg-rose-50 flex gap-3 items-start">
                  <i className="fa-solid fa-triangle-exclamation text-rose-500 mt-0.5" ></i>
                  <div>
                    <p className="text-sm font-semibold text-rose-800">{alerte.message}</p>
                    <p className="text-xs text-rose-600 mt-1">{new Date(alerte.created_at).toLocaleString('fr-FR')}</p>
                  </div>
                </div>
              ))}
              {machine.alertes?.length === 0 && (
                <div className="p-4 rounded-lg border border-emerald-100 bg-emerald-50 text-center">
                  <p className="text-sm text-emerald-700 font-medium">Aucune alerte en cours</p>
                </div>
              )}
            </div>
          </div>

          {/* Last Interventions */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Dernières Interventions</h2>
            <div className="space-y-4">
              {machine.interventions?.map(int => (
                <div key={int.id} className="relative pl-4 border-l-2 border-slate-200">
                  <div className="absolute w-2.5 h-2.5 bg-white border-2 border-slate-300 rounded-full -left-[6px] top-1"></div>
                  <p className="text-sm font-semibold text-slate-800">{int.description}</p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                    <i className="fa-solid fa-screwdriver-wrench text-[10px]" ></i>
                    {new Date(int.created_at).toLocaleDateString('fr-FR')} — {int.statut}
                  </p>
                </div>
              ))}
              {machine.interventions?.length === 0 && (
                <p className="text-sm text-slate-400">Aucun historique d'intervention.</p>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* ── Modals ── */}
      {/* Telemetry Modal */}
      {isTelemetryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-800">Saisir une mesure</h3>
              <button onClick={() => setTelemetryModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <i className="fa-solid fa-xmark text-xl" ></i>
              </button>
            </div>
            <form onSubmit={handleTelemetrySubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Température (°C)</label>
                <input 
                  type="number" step="0.1" required
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={telemetryForm.temperature}
                  onChange={(e) => setTelemetryForm({...telemetryForm, temperature: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Pression (Bar)</label>
                <input 
                  type="number" step="0.1" required
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={telemetryForm.pression}
                  onChange={(e) => setTelemetryForm({...telemetryForm, pression: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Vibration (mm/s) - Optionnel</label>
                <input 
                  type="number" step="0.1"
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
                  value={telemetryForm.vibration}
                  onChange={(e) => setTelemetryForm({...telemetryForm, vibration: e.target.value})}
                />
              </div>
              <div className="pt-2">
                <button 
                  type="submit" disabled={submitting}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 text-white font-semibold rounded-xl shadow-sm transition-colors"
                >
                  {submitting ? 'Enregistrement...' : 'Enregistrer la mesure'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fault Modal */}
      {isFaultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-rose-100 bg-rose-50">
              <h3 className="text-lg font-bold text-rose-800 flex items-center gap-2">
                <i className="fa-solid fa-triangle-exclamation" ></i>
                Signaler un défaut
              </h3>
              <button onClick={() => setFaultModalOpen(false)} className="text-rose-400 hover:text-rose-600 p-1">
                <i className="fa-solid fa-xmark text-xl" ></i>
              </button>
            </div>
            <form onSubmit={handleFaultSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description du problème</label>
                <textarea 
                  required rows="3"
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none transition-all resize-none"
                  placeholder="Ex: Fuite d'huile détectée au niveau de la valve principale..."
                  value={faultForm.message}
                  onChange={(e) => setFaultForm({...faultForm, message: e.target.value})}
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Niveau d'urgence</label>
                <select 
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none transition-all"
                  value={faultForm.niveau}
                  onChange={(e) => setFaultForm({...faultForm, niveau: e.target.value})}
                >
                  <option value="Urgent">Urgent (Arrêt immédiat)</option>
                  <option value="Moyen">Moyen (À vérifier rapidement)</option>
                  <option value="Faible">Faible (Intervention planifiée)</option>
                </select>
              </div>
              <div className="pt-2">
                <button 
                  type="submit" disabled={submitting}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 disabled:opacity-70 text-white font-semibold rounded-xl shadow-sm transition-colors"
                >
                  {submitting ? 'Envoi en cours...' : 'Signaler et mettre en panne'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MachineDetails;
