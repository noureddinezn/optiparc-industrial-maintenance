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
            <div className="bg-gradient-to-r from-green-700 to-green-800 px-8 py-6 text-center">
              <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <i className="fa-solid fa-right-to-bracket text-2xl text-white" aria-hidden="true"></i>
              </div>
              <h1 className="text-2xl font-black text-white">Bienvenue</h1>
              <p className="text-green-200 text-sm mt-1">Connectez-vous à votre espace OptiParc</p>
            </div>
            {/* Form body */}
            <div className="px-8 py-8">
              <Login onNavigate={() => navigate('/register')} />
            </div>
          </div>

          {/* Bottom link */}
          <p className="text-center text-white/60 text-sm mt-6">
            © {new Date().getFullYear()} OptiParc — Plateforme GMAO
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   REGISTER PAGE
   ═══════════════════════════════════════════ */
function RegisterPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen relative flex flex-col" style={authBgStyle}>
      {/* Decorative elements */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -left-20 w-80 h-80 bg-emerald-400/8 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Navbar */}
      <AuthNavbar activePage="register" />

      {/* Form centered */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-24">
        <div className="w-full max-w-md">
          {/* Glass card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/30 border border-white/20 overflow-hidden">
            {/* Card header */}
            <div className="bg-gradient-to-r from-green-700 to-green-800 px-8 py-6 text-center">
              <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <i className="fa-solid fa-user-plus text-2xl text-white" aria-hidden="true"></i>
              </div>
              <h1 className="text-2xl font-black text-white">Créer un compte</h1>
              <p className="text-green-200 text-sm mt-1">Rejoignez la plateforme GMAO OptiParc</p>
            </div>
            {/* Form body */}
            <div className="px-8 py-8">
              <Register onNavigate={() => navigate('/login')} />
            </div>
          </div>

          {/* Bottom link */}
          <p className="text-center text-white/60 text-sm mt-6">
            © {new Date().getFullYear()} OptiParc — Plateforme GMAO
          </p>
        </div>
      </div>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/machines" element={<AdminLayout><MachinesList /></AdminLayout>} />
          <Route path="/admin/machines/new" element={<AdminLayout><MachineForm /></AdminLayout>} />
          <Route path="/admin/machines/:id/edit" element={<AdminLayout><MachineForm /></AdminLayout>} />
          <Route path="/admin/machines/:id/qr" element={<AdminLayout><MachineQRCode /></AdminLayout>} />
          <Route path="/admin/interventions" element={<AdminLayout><AdminInterventions /></AdminLayout>} />
          <Route path="/admin/alertes" element={<AdminLayout><AdminAlertes /></AdminLayout>} />
          <Route path="/admin/techniciens" element={<AdminLayout><AdminTechnicians /></AdminLayout>} />
          <Route path="/admin/parametres" element={<AdminLayout><AdminParametres /></AdminLayout>} />
          <Route path="/admin/profile" element={<AdminLayout><AdminProfile /></AdminLayout>} />

          <Route path="/tech" element={<TechLayout><DashboardTech /></TechLayout>} />
          <Route path="/tech/dashboard" element={<TechLayout><DashboardTech /></TechLayout>} />
          <Route path="/tech/machines" element={<TechLayout><TechMachinesList /></TechLayout>} />
          <Route path="/tech/interventions" element={<TechLayout><TechInterventions /></TechLayout>} />
          <Route path="/tech/signaler" element={<TechLayout><TechSignalerProbleme /></TechLayout>} />
          <Route path="/tech/profile" element={<TechLayout><TechnicianProfile userId={1} /></TechLayout>} />
          <Route path="/tech/scanner" element={<TechLayout><QRScannerView /></TechLayout>} />
          <Route path="/tech/machines/:id" element={<TechLayout><MachineDetails /></TechLayout>} />
          <Route path="/tech/machines/:id/action" element={<TechLayout><TechnicianActionForm userId={1} /></TechLayout>} />

          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
