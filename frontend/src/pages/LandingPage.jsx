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
                />

                {/* Accent glows */}
                <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-green-500/15 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />

                {/* Content */}
                <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2.5 bg-green-500/10 border border-green-400/30 text-green-300 text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full mb-8 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                        Plateforme GMAO — OptiParc
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight mb-6">
                        Supervisez votre
                        <span className="block bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                            parc industriel
                        </span>
                        en temps réel
                    </h1>

                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                        Une solution de gestion de maintenance assistée par ordinateur dédiée aux équipes techniques et de supervision d'OptiParc.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={() => navigate('/register')}
                            className="group flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-xl shadow-green-600/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-green-500/40"
                        >
                            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
                            Créer un compte
                            <i className="fa-solid fa-arrow-right text-sm group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                        </button>
                        <button
                            onClick={() => navigate('/login')}
                            className="flex items-center gap-3 border-2 border-white/30 hover:border-white/60 text-white font-bold text-base px-8 py-4 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
                        >
                            <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                            Espace membre
                        </button>
                    </div>

                    {/* Stats row */}
                    <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
                        {[
                            { num: '500+', label: 'Machines' },
                            { num: '24/7', label: 'Supervision' },
                            { num: '99%', label: 'Disponibilité' },
                        ].map(s => (
                            <div key={s.label} className="text-center">
                                <p className="text-3xl font-black text-white">{s.num}</p>
                                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
                    <i className="fa-solid fa-chevron-down text-2xl" aria-hidden="true"></i>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                FEATURES STRIP
            ═══════════════════════════════════════ */}
            <section className="bg-slate-50 border-y border-slate-200">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: 'fa-bolt', color: 'text-amber-500 bg-amber-50', title: 'Alertes en Temps Réel', desc: 'Détectez les déviations machines instantanément grâce aux capteurs IoT intégrés.' },
                        { icon: 'fa-qrcode', color: 'text-green-600 bg-green-50', title: 'Scan QR Code', desc: 'Identifiez et diagnostiquez chaque équipement en scannant son QR code dédié.' },
                        { icon: 'fa-chart-line', color: 'text-blue-600 bg-blue-50', title: 'Suivi Analytique', desc: 'Visualisez la disponibilité, les KPIs et les tendances via un dashboard complet.' },
                    ].map(f => (
                        <div key={f.title} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${f.color}`}>
                                <i className={`fa-solid ${f.icon} text-xl`} aria-hidden="true"></i>
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-slate-800 mb-1">{f.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ═══════════════════════════════════════
                À PROPOS D'OPTIPARC
            ═══════════════════════════════════════ */}
            <section id="apropos" className="py-24 px-6 lg:px-10 bg-white">
                <div className="max-w-7xl mx-auto">

                    {/* Section header */}
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600 mb-4 block">
                            À propos d'OptiParc
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
                            Un leader mondial,
                            <span className="text-green-700"> une maintenance d'excellence</span>
                        </h2>
                        <p className="text-lg text-slate-500">
                            Découvrez pourquoi OptiParc mise sur une solution GMAO de pointe pour garantir la continuité de ses opérations.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Card 1 */}
                        <div className="group relative overflow-hidden bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                                    <i className="fa-solid fa-earth-africa text-3xl" aria-hidden="true"></i>
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                                    Leader Mondial des Phosphates
                                </h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    OptiParc est le premier exportateur mondial de phosphates et de dérivés, contrôlant près de <strong>70%</strong> des réserves mondiales. Avec des opérations sur 4 continents, le groupe est un pilier stratégique de l'économie marocaine.
                                </p>
                                <div className="mt-6 flex items-center gap-2 text-green-700 text-sm font-bold">
                                    <span>En savoir plus</span>
                                    <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group relative overflow-hidden bg-gradient-to-br from-green-700 to-green-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-white">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                    <i className="fa-solid fa-wheat-awn text-3xl text-green-300" aria-hidden="true"></i>
                                </div>
                                <h3 className="text-xl font-extrabold text-white mb-3">
                                    Nourrir le Monde
                                </h3>
                                <p className="text-green-100 text-sm leading-relaxed">
                                    OptiParc fournit les intrants essentiels à la production agricole mondiale. Ses engrais contribuent directement à nourrir <strong>milliards de personnes</strong> en Afrique, en Asie et en Amérique latine, soutenant une agriculture durable et résiliente.
                                </p>
                                <div className="mt-6 flex items-center gap-2 text-green-300 text-sm font-bold">
                                    <span>Notre impact</span>
                                    <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="group relative overflow-hidden bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-700" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-slate-800 group-hover:text-white transition-colors duration-300">
                                    <i className="fa-solid fa-gears text-3xl" aria-hidden="true"></i>
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                                    Excellence Technologique
                                </h3>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    La maintenance prédictive et préventive est au cœur de la stratégie OptiParc. Cette plateforme GMAO permet de <strong>réduire les temps d'arrêt</strong>, d'optimiser les interventions et d'assurer une disponibilité maximale des équipements critiques.
                                </p>
                                <div className="mt-6 flex items-center gap-2 text-slate-700 text-sm font-bold">
                                    <span>Notre technologie</span>
                                    <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true"></i>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                HOW IT WORKS
            ═══════════════════════════════════════ */}
            <section className="py-24 px-6 lg:px-10 bg-slate-900">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-400 mb-4 block">
                            Fonctionnement
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white">
                            Comment ça marche ?
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connector line (desktop) */}
                        <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-0.5 bg-green-700/40" />

                        {[
                            { num: '01', icon: 'fa-qrcode', title: 'Scanner la Machine', desc: 'Le technicien scanne le QR code de l\'équipement pour accéder instantanément à sa fiche, son historique et ses alertes actives.' },
                            { num: '02', icon: 'fa-screwdriver-wrench', title: 'Créer l\'Intervention', desc: 'L\'administrateur ou le technicien crée et assigne une intervention avec priorité, type et description détaillée de la panne.' },
                            { num: '03', icon: 'fa-circle-check', title: 'Valider & Clôturer', desc: 'Une fois la réparation effectuée, le technicien rédige le compte-rendu et clôture l\'intervention pour archivage automatique.' },
                        ].map((step, i) => (
                            <div
                                key={step.num}
                                className="relative bg-slate-800/60 border border-slate-700/50 rounded-3xl p-8 hover:border-green-700/50 hover:bg-slate-800 transition-all duration-300 group"
                            >
                                <div className="w-12 h-12 bg-green-700 text-white text-sm font-black rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-700/30">
                                    {step.num}
                                </div>
                                <div className="w-10 h-10 bg-slate-700 text-green-400 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-700 group-hover:text-white transition-colors">
                                    <i className={`fa-solid ${step.icon} text-base`} aria-hidden="true"></i>
                                </div>
                                <h3 className="text-lg font-extrabold text-white mb-3">{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                CTA SECTION
            ═══════════════════════════════════════ */}
            <section className="py-24 px-6 lg:px-10 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-gradient-to-br from-green-700 to-green-900 rounded-3xl p-12 md:p-16 shadow-2xl shadow-green-900/20 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-5"
                            style={{
                                backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                                backgroundSize: '20px 20px',
                            }}
                        />
                        <div className="relative z-10">
                            <i className="fa-solid fa-rocket text-5xl text-green-300 mb-6 block" aria-hidden="true"></i>
                            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                                Prêt à optimiser votre maintenance ?
                            </h2>
                            <p className="text-green-100 text-lg mb-10 max-w-xl mx-auto">
                                Rejoignez les équipes OptiParc qui supervisent leurs actifs industriels avec précision et efficacité.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                <button
                                    onClick={() => navigate('/register')}
                                    className="flex items-center gap-3 bg-white text-green-800 font-bold text-base px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                                >
                                    <i className="fa-solid fa-user-plus" aria-hidden="true"></i>
                                    S'inscrire maintenant
                                </button>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="flex items-center gap-3 border-2 border-white/40 text-white font-bold text-base px-8 py-4 rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-1"
                                >
                                    <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i>
                                    Se connecter
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
                FOOTER
            ═══════════════════════════════════════ */}
            <footer className="bg-slate-950 py-10 px-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                    <img src={ocpLogo} alt="OptiParc" className="h-10 w-auto object-contain opacity-80" />
                </div>
                <p className="text-slate-500 text-sm">
                    © {new Date().getFullYear()} OptiParc — Plateforme GMAO Industrielle. Tous droits réservés.
                </p>
            </footer>

        </div>
    );
};

export default LandingPage;
