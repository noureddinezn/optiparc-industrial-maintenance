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

