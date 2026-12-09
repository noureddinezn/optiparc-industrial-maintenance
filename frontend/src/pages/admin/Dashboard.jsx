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
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-slate-200/80 p-6 hover:shadow-md hover:border-slate-300/80 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-500 truncate">{stat.title}</p>
                <p className="text-4xl font-extrabold text-slate-800 mt-3 tracking-tight">{stat.value}</p>
                <div className="mt-3 flex items-center gap-1.5">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full ${stat.trendBg} ${stat.trendColor}`}>
                    <i className={`fa-solid ${stat.trendUp ? 'fa-arrow-trend-up' : 'fa-arrow-trend-down'} text-[10px]`}></i>
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div className={`${stat.iconBg} p-3.5 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                <i className={`fa-solid ${stat.icon} ${text-xl ${stat.iconColo}`}`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200/80 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-800">Activité Récente</h2>
            <a href="#" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 flex items-center gap-1.5 transition-colors">
              Voir tout <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" ></i>
            </a>
          </div>
          <div className="space-y-4">
            {(data?.activite_recente || []).length > 0 ? (
              data.activite_recente.map((item, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 -mx-3 px-3 rounded-lg transition-colors">
                  <span className={`h-2.5 w-2.5 rounded-full ${item.color} flex-shrink-0`} />
                  <p className="text-sm text-slate-700 flex-1 font-medium">{item.label}</p>
                  <span className="text-xs text-slate-400 flex-shrink-0">{item.time}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500 py-4 text-center">Aucune activité récente.</p>
            )}
          </div>
        </div>

        {/* Machine Status */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200/80 p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-6">État des Machines</h2>
          <div className="space-y-5">
            {[
              { label: 'Opérationnelles', value: data?.etat_machines?.operationnelles || 0, total: data?.etat_machines?.total || 1, color: 'bg-emerald-500' },
              { label: 'En maintenance', value: data?.etat_machines?.en_maintenance || 0, total: data?.etat_machines?.total || 1, color: 'bg-amber-500' },
              { label: 'Hors service', value: data?.etat_machines?.hors_service || 0, total: data?.etat_machines?.total || 1, color: 'bg-rose-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-slate-600">{item.label}</span>
                  <span className="text-sm font-bold text-slate-800">{item.value}/{item.total}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${(item.value / item.total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <hr className="my-6 border-slate-100" />
          <div className="text-center">
            <p className="text-3xl font-extrabold text-slate-800">{data?.etat_machines?.taux_disponibilite || 0}<span className="text-lg text-slate-400">%</span></p>
            <p className="text-sm text-slate-500 mt-1">Taux de disponibilité global</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
