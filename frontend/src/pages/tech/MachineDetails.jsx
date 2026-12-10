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
