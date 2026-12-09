import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import api from '../../services/api';

const MachineManager = () => {
    const [machines, setMachines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Add Machine Modal States
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [addForm, setAddForm] = useState({ nom: '', emplacement: '', type: 'Standard' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // QR Code Modal States
    const [isQrModalOpen, setIsQrModalOpen] = useState(false);
    const [selectedMachineForQr, setSelectedMachineForQr] = useState(null);
    const qrPrintRef = useRef(null);
    // Details Modal States
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedMachineDetails, setSelectedMachineDetails] = useState(null);
    const [loadingDetails, setLoadingDetails] = useState(false);
    useEffect(() => {
        fetchMachines();
    }, []);

    const fetchMachines = async () => {
        try {
            setLoading(true);
            const response = await api.get('/machines');
            setMachines(response.data);
        } catch (error) {
            console.error("Erreur de chargement des machines:", error);
            setMachines([]);
        } finally {
            setLoading(false);
        }
    };

    const handleAddSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const code_qr = `MAC-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
            await api.post('/machines', { ...addForm, code_qr });
            setIsAddModalOpen(false);
            setAddForm({ nom: '', emplacement: '', type: 'Standard' });
            fetchMachines(); // Refresh list
        } catch (error) {
            console.error("Erreur ajout machine:", error);
            alert("Erreur lors de l'ajout.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const openDetailsModal = async (id) => {
        setIsDetailsModalOpen(true);
        setLoadingDetails(true);
        setSelectedMachineDetails(null);
        try {
            const response = await api.get(`/machines/${id}/details`);
            setSelectedMachineDetails(response.data);
        } catch (error) {
            console.error("Erreur de chargement des détails:", error);
            alert("Impossible de charger les détails de cette machine.");
            setIsDetailsModalOpen(false);
        } finally {
            setLoadingDetails(false);
        }
    };

    const openQrModal = (machine) => {
        setSelectedMachineForQr(machine);
        setIsQrModalOpen(true);
    };

    const handlePrintQR = () => {
        const printContent = qrPrintRef.current;
        const windowPrint = window.open('', '', 'width=600,height=600');
        windowPrint.document.write(`
            <html>
                <head>
                    <title>Print QR Code - ${selectedMachineForQr.nom}</title>
                    <style>
                        body { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; font-family: sans-serif; }
                        h1 { font-size: 24px; margin-bottom: 5px; }
                        p { font-size: 14px; color: #666; margin-bottom: 20px; }
                    </style>
                </head>
                <body>
                    <h1>${selectedMachineForQr.nom}</h1>
                    <p>ID: MAC-${selectedMachineForQr.id} | ${selectedMachineForQr.emplacement}</p>
                    ${printContent.innerHTML}
                </body>
            </html>
        `);
        windowPrint.document.close();
        windowPrint.focus();
        setTimeout(() => {
            windowPrint.print();
            windowPrint.close();
        }, 250);
    };

    const filteredMachines = machines.filter(m => 
        m.nom.toLowerCase().includes(searchTerm.toLowerCase()) || 
        m.emplacement.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusBadge = (statut) => {
        switch(statut) {
            case 'actif': 
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-500/20"><i className="fa-solid fa-check-circle w-3.5 h-3.5"  ></i> Actif</span>;
            case 'en_panne':
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-500/20"><i className="fa-solid fa-exclamation-triangle w-3.5 h-3.5"  ></i> En Panne</span>;
            default:
                return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-500/20">Maintenance</span>;
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-8 py-10 bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Gestion des Équipements</h1>
                    <p className="text-slate-500 font-medium mt-2">Gérez vos machines, statuts, et générez les codes QR.</p>
                </div>
                <button 
                    onClick={() => setIsAddModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-sm transition-colors"
                >
                    <i className="fa-solid fa-plus w-5 h-5"  ></i> Ajouter une Machine
                </button>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-4 rounded-t-2xl border border-slate-200 border-b-0 flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <i className="fa-solid fa-search absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"  ></i>
                    <input 
                        type="text" 
                        placeholder="Rechercher une machine ou une zone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                    />
                </div>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-b-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Machine</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Emplacement</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut Actuel</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <i className="fa-solid fa-spinner fa-spin text-indigo-600 fa-lg mx-auto mb-2 block" aria-hidden="true"></i>
                                        <p className="text-slate-500 text-sm">Chargement des données...</p>
                                    </td>
                                </tr>
                            ) : filteredMachines.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500 text-sm">Aucune machine trouvée.</td>
                                </tr>
                            ) : (
                                filteredMachines.map((machine) => (
                                    <tr key={machine.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-mono text-slate-400">#{machine.id}</td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-bold text-slate-900">{machine.nom}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <i className="fa-solid fa-map-marker-alt w-4 h-4 text-slate-400"  ></i>
                                                {machine.emplacement}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {getStatusBadge(machine.statut)}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button 
                                                onClick={() => openDetailsModal(machine.id)}
                                                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-sky-50 text-slate-600 hover:text-sky-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors mr-2"
                                                title="Voir Détails"
                                            >
                                                <i className="fa-solid fa-eye w-4 h-4" ></i> Détails
                                            </button>
                                            <button 
                                                onClick={() => openQrModal(machine)}
                                                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-indigo-50 text-slate-600 hover:text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                                            >
                                                <i className="fa-solid fa-qrcode w-4 h-4"  ></i> Générer QR
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- Modals --- */}

            {/* Add Machine Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
                            <h3 className="text-lg font-bold text-slate-900">Nouvelle Machine</h3>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                <i className="fa-solid fa-xmark w-6 h-6"  ></i>
                            </button>
                        </div>
                        <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Nom de la Machine</label>
                                <input 
                                    required type="text" 
                                    className="w-full bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                                    value={addForm.nom} onChange={(e) => setAddForm({...addForm, nom: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Emplacement / Zone</label>
                                <input 
                                    required type="text" 
                                    className="w-full bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                                    value={addForm.emplacement} onChange={(e) => setAddForm({...addForm, emplacement: e.target.value})}
                                />
                            </div>
                            <div className="mt-8 flex gap-3">
                                <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 px-4 py-2.5 font-bold text-slate-700 border rounded-xl hover:bg-slate-50">Annuler</button>
                                <button type="submit" disabled={isSubmitting} className="flex-1 px-4 py-2.5 font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 flex justify-center items-center">
                                    {isSubmitting ? 'Ajout...' : 'Enregistrer'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* QR Code Modal */}
            {isQrModalOpen && selectedMachineForQr && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200 text-center">
                        <div className="p-8">
                            <h3 className="text-xl font-black text-slate-900">{selectedMachineForQr.nom}</h3>
                            <p className="text-sm text-slate-500 font-medium mb-8 flex items-center justify-center gap-1">
                                <i className="fa-solid fa-map-marker-alt w-4 h-4"  ></i> {selectedMachineForQr.emplacement}
                            </p>
                            
                            {/* Hidden element just for printing, or we can print the visual one directly */}
                            <div className="bg-white p-4 border-2 border-dashed border-slate-200 rounded-2xl inline-block" ref={qrPrintRef}>
                                <QRCodeSVG 
                                    value={`http://app.optiparc.ma/machines/${selectedMachineForQr.id}`} 
                                    size={200}
                                    level="H"
                                    includeMargin={true}
                                />
                            </div>
