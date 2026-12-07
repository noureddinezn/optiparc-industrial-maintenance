import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ocpLogo from '../assets/ocp.png';
import heroBg from '../assets/ocp-factory.jpg';

/* ═══════════════════════════════════════════════
   LANDING PAGE — OPTIPARC GMAO
   ═══════════════════════════════════════════════ */
const LandingPage = () => {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);

    /* ── Smart Routing: redirect only if token is VALID ── */
    useEffect(() => {
        const token = localStorage.getItem('auth_token');
        const role  = localStorage.getItem('user_role');
        if (!token) return; // No token → show landing page

        // Verify token is still valid with the server
        fetch('http://localhost:8000/api/user', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => {
                if (res.ok) {
                    // Token valid → redirect to correct dashboard
                    if (role === 'admin') navigate('/admin/dashboard', { replace: true });
                    else                  navigate('/tech/dashboard',  { replace: true });
                } else {
                    // Token expired → clear stale data, show landing page
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('user_role');
                    localStorage.removeItem('user_id');
                }
            })
            .catch(() => {
                // Server unreachable → show landing page (don't redirect)
            });
    }, [navigate]);

    /* ── Navbar scroll effect ── */
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="min-h-screen font-sans bg-white">

            {/* ═══════════════════════════════════════
                NAVBAR
            ═══════════════════════════════════════ */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? 'bg-white/95 backdrop-blur-md shadow-md'
                        : 'bg-transparent'
                }`}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

                    {/* Logo only — no text */}
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img
                            src={ocpLogo}
                            alt="OptiParc"
                            className="h-14 w-auto object-contain drop-shadow-sm"
                        />
                    </button>

                    {/* Nav links */}
                    <nav className="hidden md:flex items-center gap-8">
                        <a
                            href="#accueil"
                            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                            className={`text-sm font-semibold transition-colors ${scrolled ? 'text-slate-700 hover:text-green-700' : 'text-white/90 hover:text-white'}`}
                        >
                            Accueil
                        </a>
                        <a
                            href="#apropos"
                            onClick={e => { e.preventDefault(); document.getElementById('apropos')?.scrollIntoView({ behavior: 'smooth' }); }}
                            className={`text-sm font-semibold transition-colors ${scrolled ? 'text-slate-700 hover:text-green-700' : 'text-white/90 hover:text-white'}`}
                        >
                            À propos
                        </a>
                        <button
                            onClick={() => navigate('/login')}
                            className={`text-sm font-semibold px-5 py-2 rounded-xl border-2 transition-all ${
                                scrolled
                                    ? 'border-green-700 text-green-700 hover:bg-green-50'
                                    : 'border-white/60 text-white hover:bg-white/10'
                            }`}
                        >
                            Connexion
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="text-sm font-bold px-5 py-2 rounded-xl bg-green-700 hover:bg-green-800 text-white shadow-lg shadow-green-700/30 transition-all hover:-translate-y-0.5"
                        >
                            S'inscrire
                        </button>
                    </nav>

                    {/* Mobile menu button */}
                    <button
                        className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-700' : 'text-white'}`}
                        onClick={() => navigate('/login')}
                        aria-label="Se connecter"
                    >
                        <i className="fa-solid fa-right-to-bracket text-xl" aria-hidden="true"></i>
                    </button>
                </div>
            </header>

            {/* ═══════════════════════════════════════
                HERO SECTION — Background Factory
            ═══════════════════════════════════════ */}
            <section
                id="accueil"
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
                style={{
                    backgroundImage: `url(${heroBg})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                }}
            >
                {/* Dark overlay + green gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-green-950/70 to-slate-900/85" />

                {/* Decorative grid */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                        backgroundSize: '28px 28px',
                    }}
