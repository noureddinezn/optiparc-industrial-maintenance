import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get('/admin/dashboard-data');
        setData(response.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-slate-500">Chargement des données...</div>;
  }

  const stats = [
    {
      title: 'Machines Actives',
      value: data?.stats?.machines_actives || '0',
      trend: 'Total: ' + (data?.etat_machines?.total || '0'),
      trendUp: true,
      icon: 'fa-microchip',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      trendColor: 'text-emerald-600',
      trendBg: 'bg-emerald-50',
    },
    {
      title: 'Alertes Ouvertes',
      value: data?.stats?.alertes_ouvertes || '0',
      trend: 'Non traitées',
      trendUp: false,
      icon: 'fa-triangle-exclamation',
      iconBg: 'bg-rose-50',
      iconColor: 'text-rose-600',
      trendColor: 'text-rose-600',
      trendBg: 'bg-rose-50',
    },
    {
      title: 'Interventions En Cours',
      value: data?.stats?.interventions_en_cours || '0',
      trend: 'Maintenance',
      trendUp: true,
      icon: 'fa-screwdriver-wrench',
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      trendColor: 'text-amber-600',
      trendBg: 'bg-amber-50',
    },
    {
      title: 'Dernière Mesure',
      value: data?.stats?.derniere_mesure || '--',
      trend: 'Données à jour',
      trendUp: true,
      icon: 'fa-chart-line',
      iconBg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      trendColor: 'text-sky-600',
      trendBg: 'bg-sky-50',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
            <p className="text-sm text-slate-500 mt-1">
              Vue d'ensemble de la surveillance industrielle
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <i className="fa-solid fa-clock text-xs" ></i>
            <span>Dernière mise à jour : <span className="text-slate-600 font-medium">il y a 2 min</span></span>
          </div>
        </div>
