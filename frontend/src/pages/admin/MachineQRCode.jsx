import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import api from '../../services/api';

const MachineQRCode = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [machine, setMachine] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMachine = async () => {
      try {
        const response = await api.get(`/machines/${id}`);
        setMachine(response.data);
      } catch (error) {
        console.error("Error fetching machine:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMachine();
  }, [id]);

  if (loading) return <div className="p-8 text-center text-slate-500">Chargement...</div>;
  if (!machine) return <div className="p-8 text-center text-slate-500">Machine introuvable</div>;

  // The URL that the technician's phone will open
  // In production, this should be your actual domain name.
  const scanUrl = `${window.location.protocol}//${window.location.host}/tech/machines/${machine.id}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate('/admin/machines')}
          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 transition-colors"
        >
          <i className="fa-solid fa-arrow-left" ></i>
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">QR Code Machine</h1>
          <p className="text-sm text-slate-500 mt-1">Imprimez ce code et collez-le sur l'équipement</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 flex flex-col items-center">
        {/* Printable Area */}
        <div className="border-4 border-slate-800 p-8 rounded-3xl flex flex-col items-center bg-white" id="printable-qr">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-slate-800 p-3 rounded-xl text-white">
              <i className="fa-solid fa-microchip text-xl" ></i>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">{machine.nom}</h2>
              <p className="text-sm font-bold text-slate-500 font-mono">ID: {machine.id} · {machine.emplacement}</p>
            </div>
          </div>

          <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <QRCodeSVG 
              value={scanUrl} 
              size={250}
              level={"H"}
              includeMargin={true}
            />
          </div>

          <p className="mt-6 text-sm font-semibold text-slate-500 text-center max-w-xs">
            Scanner ce code avec l'application pour accéder aux détails et signaler une panne.
          </p>
        </div>

        <div className="mt-8 flex gap-4 w-full max-w-md">
          <button 
            onClick={handlePrint}
            className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-sm transition-colors flex justify-center items-center gap-2"
          >
            <i className="fa-solid fa-print" ></i>
            Imprimer l'étiquette
          </button>
        </div>
      </div>
    </div>
  );
};

export default MachineQRCode;
