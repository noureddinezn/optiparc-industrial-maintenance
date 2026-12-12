import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

import AdminLayout from './layouts/AdminLayout';
import TechLayout from './layouts/TechLayout';

import Login from './components/Login';
import Register from './components/Register';
import PageLoader from './components/PageLoader';
const LandingPage = React.lazy(() => import('./pages/LandingPage'));

import ocpLogo from './assets/ocp.png';

// Admin pages — lazy loaded
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const MachinesList = React.lazy(() => import('./pages/admin/MachineManager'));
const MachineForm = React.lazy(() => import('./pages/admin/MachineForm'));
const MachineQRCode = React.lazy(() => import('./pages/admin/MachineQRCode'));
const AdminInterventions = React.lazy(() => import('./pages/admin/AdminInterventions'));
const AdminAlertes = React.lazy(() => import('./pages/admin/AdminAlertes'));
const AdminParametres = React.lazy(() => import('./pages/admin/AdminParametres'));
const AdminTechnicians = React.lazy(() => import('./pages/admin/AdminTechnicians'));
const AdminProfile = React.lazy(() => import('./pages/admin/AdminProfile'));

// Tech pages — lazy loaded
const DashboardTech = React.lazy(() => import('./pages/tech/DashboardTech'));
const TechMachinesList = React.lazy(() => import('./pages/tech/TechMachinesList'));
const TechInterventions = React.lazy(() => import('./pages/tech/TechInterventions'));
const TechSignalerProbleme = React.lazy(() => import('./pages/tech/TechSignalerProbleme'));
const MachineDetails = React.lazy(() => import('./pages/tech/MachineDetails'));
const TechnicianProfile = React.lazy(() => import('./pages/tech/TechnicianProfile'));
const QRScannerView = React.lazy(() => import('./pages/tech/QRScannerView'));
const TechnicianActionForm = React.lazy(() => import('./pages/tech/TechnicianActionForm'));

/* Auth background uses pure CSS gradient — no image download needed */
const authBgStyle = {
    background: 'linear-gradient(135deg, #0f172a 0%, #064e3b 35%, #0f3028 65%, #111827 100%)',
};

/* ═══════════════════════════════════════════
   AUTH NAVBAR — shared between Login & Register
   ═══════════════════════════════════════════ */
function AuthNavbar({ activePage }) {
  const navigate = useNavigate();
  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
        {/* Logo only */}
        <button onClick={() => navigate('/')} className="flex-shrink-0">
          <img src={ocpLogo} alt="OptiParc" width="56" height="56" className="h-14 w-14 object-contain drop-shadow-md" />
        </button>

        {/* Nav */}
        <nav className="flex items-center gap-4">
          <button
            onClick={() => navigate('/')}
            className="text-sm font-semibold text-white/80 hover:text-white transition-colors hidden sm:block"
          >
            <i className="fa-solid fa-arrow-left text-xs mr-1" aria-hidden="true"></i>
            Accueil
          </button>
          <button
            onClick={() => navigate('/login')}
            className={`text-sm font-semibold px-5 py-2 rounded-xl border-2 transition-all ${
              activePage === 'login'
                ? 'border-white text-white bg-white/10'
                : 'border-white/40 text-white/80 hover:border-white/70 hover:text-white'
            }`}
          >
            Connexion
          </button>
          <button
            onClick={() => navigate('/register')}
            className={`text-sm font-bold px-5 py-2 rounded-xl transition-all ${
              activePage === 'register'
                ? 'bg-white text-green-800 shadow-lg'
                : 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-700/30 hover:-translate-y-0.5'
            }`}
          >
            S'inscrire
          </button>
        </nav>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════
   LOGIN PAGE
   ═══════════════════════════════════════════ */
function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen relative flex flex-col" style={authBgStyle}>
      {/* Decorative elements */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-emerald-400/8 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Navbar */}
      <AuthNavbar activePage="login" />

      {/* Form centered */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-md">
          {/* Glass card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/30 border border-white/20 overflow-hidden">
            {/* Card header */}
