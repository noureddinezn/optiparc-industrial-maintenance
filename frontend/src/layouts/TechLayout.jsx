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
              >
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-sm">
                  <span className="text-white text-xs font-bold">TM</span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold text-slate-700 leading-tight">Mohamed T.</p>
                  <p className="text-[11px] text-slate-400 leading-tight">Technicien</p>
                </div>
                <i className={`fa-solid fa-chevron-down hidden sm:block text-slate-400 text-[10px] transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`} ></i>
              </button>

              {profileMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                    <div className="px-4 py-2.5 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-800">Mohamed Technicien</p>
                      <p className="text-xs text-slate-400">tech@optiparc.ma</p>
                      <span className="inline-block mt-1.5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 rounded-full">
                        Technicien
                      </span>
                    </div>
                    <button onClick={() => { navigate('/tech/profile'); setProfileMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                      <i className="fa-solid fa-user text-slate-400 w-4" ></i> Mon Profil
                    </button>
                    <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                      <i className="fa-solid fa-gear text-slate-400 w-4" ></i> Paramètres
                    </button>
                    <hr className="my-1 border-slate-100" />
                    <button onClick={() => navigate('/login')} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors">
                      <i className="fa-solid fa-right-from-bracket w-4" ></i> Déconnexion
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ═══════════════════════════════════════════
          MOBILE OVERLAY
      ═══════════════════════════════════════════ */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ═══════════════════════════════════════════
          LEFT SIDEBAR — INDUSTRIAL DARK THEME
      ═══════════════════════════════════════════ */}
      <aside
        className={`fixed top-0 left-0 z-20 h-screen bg-[#0c1222] transform transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 ${sidebarWidth}`}
      >
        <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-700/40">
          <img
            src={ocpLogo}
            alt="OptiParc Logo"
            className={`object-contain flex-shrink-0 transition-all duration-300 ${sidebarCollapsed ? 'h-8 w-8' : 'h-10'}`}
          />
          {!sidebarCollapsed && (
            <div className="overflow-hidden">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest truncate">Maintenance</p>
            </div>
          )}
        </div>

        <div className="flex flex-col h-[calc(100vh-4rem)] justify-between">
          <nav className="px-3 py-6 space-y-1 overflow-y-auto">
            {!sidebarCollapsed && (
              <p className="px-3 mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-600">
                Navigation
              </p>
            )}

            {navItems.map((item) => {
              const isActive = location.pathname.includes(item.href);
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.href);
                    setSidebarOpen(false);
                  }}
                  title={sidebarCollapsed ? item.name : undefined}
                  className={`w-full flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 group relative
                    ${sidebarCollapsed ? 'px-0 py-3 justify-center' : 'px-3 py-2.5'}
                    ${isActive
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                      : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                    }`}
                >
                  <i
                    className={`fa-solid ${item.icon} w-5 flex-shrink-0 transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                    }`}></i>
                  {!sidebarCollapsed && (
                    <>
                      <span className="truncate">{item.name}</span>
                      {item.badge && (
                        <span className={`ml-auto text-[11px] font-bold min-w-[22px] text-center px-1.5 py-0.5 rounded-full ${
                          isActive ? 'bg-white/20 text-white' : 'bg-emerald-500/15 text-emerald-400'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {sidebarCollapsed && item.badge && (
                    <span className="absolute top-1.5 right-2.5 h-2 w-2 rounded-full bg-emerald-400" />
                  )}
                </button>
              );
            })}

            {!sidebarCollapsed && <hr className="my-5 border-slate-800" />}

            {!sidebarCollapsed && (
              <div className="px-1 mt-2">
                <p className="px-2 mb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-600">
                  Action Rapide
                </p>
                <button onClick={() => { navigate('/tech/signaler'); setSidebarOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 hover:text-rose-300 border border-rose-500/20 text-sm font-medium transition-all duration-200 mb-2">
                  <i className="fa-solid fa-triangle-exclamation" ></i>
                  Urgence Machine
                </button>
                <button onClick={() => { navigate('/tech/scanner'); setSidebarOpen(false); }} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-sky-500/10 text-sky-400 hover:bg-sky-500/20 hover:text-sky-300 border border-sky-500/20 text-sm font-medium transition-all duration-200">
                  <i className="fa-solid fa-qrcode" ></i>
                  Scanner QR
                </button>
              </div>
            )}
          </nav>

          <div className="px-3 pb-4">
            {!sidebarCollapsed ? (
              <div className="px-3 py-3 rounded-xl bg-slate-800/60 border border-slate-700/40">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-sky-500/10 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-screwdriver-wrench text-sky-400 text-xs" ></i>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-300 truncate">Équipe Matin</p>
                    <p className="text-[11px] text-emerald-400 flex items-center gap-1.5 mt-0.5">
                      <i className="fa-solid fa-circle text-[5px] animate-pulse" ></i>
                      En service
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex justify-center">
                <i className="fa-solid fa-circle text-emerald-400 text-[6px] animate-pulse" ></i>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════
          MAIN CONTENT AREA
      ═══════════════════════════════════════════ */}
      <main className={`pt-16 ${mainPadding} min-h-screen transition-all duration-300`}>
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default TechLayout;
