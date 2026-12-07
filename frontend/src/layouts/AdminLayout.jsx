import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ocpLogo from '../assets/ocp.png';

const navItems = [
  { name: 'Dashboard', icon: 'fa-gauge-high', href: '/admin/dashboard' },
  { name: 'Gestion des Machines', icon: 'fa-microchip', href: '/admin/machines' },
  { name: 'Équipe Technique', icon: 'fa-users', href: '/admin/techniciens' },
  { name: 'Interventions', icon: 'fa-screwdriver-wrench', href: '/admin/interventions' },
  { name: 'Alertes', icon: 'fa-bell', href: '/admin/alertes', badge: 3 },
  { name: 'Paramètres', icon: 'fa-gear', href: '/admin/parametres' },
];

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarWidth = sidebarCollapsed ? 'w-[72px]' : 'w-64';
  const mainPadding = sidebarCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64';

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ═══════════════════════════════════════════
          TOP NAVBAR
      ═══════════════════════════════════════════ */}
      <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-white border-b border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="flex items-center justify-between h-full px-4 lg:px-6">

          {/* Left — Hamburger (mobile) + sidebar toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
              aria-label="Toggle sidebar"
            >
              <i className={`fa-solid ${sidebarOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>

            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:flex p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              aria-label="Collapse sidebar"
            >
              <i className={`fa-solid ${sidebarCollapsed ? 'fa-angles-right' : 'fa-angles-left'} text-sm`}></i>
            </button>

            <div className="h-5 w-px bg-slate-200 hidden lg:block" />
            <span className="text-sm font-medium text-slate-400 hidden lg:block">
              Surveillance Industrielle
            </span>
          </div>

          {/* Center — Global Search */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" ></i>
              <input
                type="text"
                placeholder="Rechercher machines, alertes, interventions..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50/80 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 focus:bg-white transition-all duration-200"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden xl:inline-flex items-center gap-0.5 px-2 py-0.5 text-[10px] font-medium text-slate-400 bg-slate-100 rounded border border-slate-200">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Right — Notifications + Profile */}
          <div className="flex items-center gap-1.5">
            <button className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
              <i className="fa-solid fa-magnifying-glass text-base" ></i>
            </button>

            <button className="relative p-2.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
              <i className="fa-solid fa-bell text-base" ></i>
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
