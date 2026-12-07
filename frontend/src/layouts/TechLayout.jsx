import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ocpLogo from '../assets/ocp.png';

const navItems = [
  { name: 'Tableau de Bord', icon: 'fa-gauge-high', href: '/tech/dashboard' },
  { name: 'Mes Machines', icon: 'fa-microchip', href: '/tech/machines' },
  { name: 'Mes Interventions', icon: 'fa-screwdriver-wrench', href: '/tech/interventions', badge: 5 },
  { name: 'Signaler Problème', icon: 'fa-triangle-exclamation', href: '/tech/signaler' },
];

const TechLayout = ({ children }) => {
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
      <header className="fixed top-0 left-0 right-0 z-30 h-16 bg-white border-b border-slate-200 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between h-full px-4 lg:px-6">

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
              Espace Technicien
            </span>
          </div>

          {/* Center — Quick Search / Scanner */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <i className="fa-solid fa-qrcode absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" ></i>
              <input
                type="text"
                placeholder="Scanner ou Rechercher Machine..."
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
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-rose-500 items-center justify-center text-[9px] font-bold text-white">2</span>
              </span>
            </button>

            <div className="h-8 w-px bg-slate-200 mx-1" />

            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-slate-50 transition-colors"
