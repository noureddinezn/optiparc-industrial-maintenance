import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scanner } from '@yudiel/react-qr-scanner';

const QRScannerView = () => {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const handleDecode = (result) => {
        if (result && result.length > 0) {
            const qrText = result[0].rawValue;
            // Assuming the QR contains a URL like: http://domain.com/tech/machines/5
            // We extract the ID from the end of the URL
            try {
                const urlParts = qrText.split('/');
                const machineId = urlParts[urlParts.length - 1];
                
                if (machineId && !isNaN(machineId)) {
                    // Navigate directly to the action form for this machine
                    navigate(`/tech/machines/${machineId}/action`);
                } else {
                    setError("Code QR invalide. Veuillez scanner un code d'équipement.");
                }
            } catch (err) {
                setError("Erreur de lecture du code QR.");
            }
        }
    };

    const handleError = (error) => {
        console.error(error);
        setError("Erreur d'accès à la caméra. Vérifiez vos permissions.");
    };

    return (
        <div className="max-w-md mx-auto bg-slate-900 min-h-screen flex flex-col">
            <div className="p-6 text-center text-white pt-12">
                <i className="fa-solid fa-qrcode w-12 h-12 mx-auto mb-4 text-indigo-400"  ></i>
                <h1 className="text-2xl font-bold mb-2">Scanner l'équipement</h1>
                <p className="text-slate-400 text-sm">Placez le code QR de la machine au centre du cadre pour l'identifier.</p>
            </div>

            <div className="flex-1 flex flex-col justify-center px-4 pb-20">
                <div className="bg-black rounded-3xl overflow-hidden border-4 border-slate-700 shadow-2xl relative">
                    <Scanner
                        onScan={handleDecode}
                        onError={handleError}
                        formats={['qr_code']}
                        components={{ audio: false, finder: false }}
                    />
                    {/* Visual Target Reticle */}
                    <div className="absolute inset-0 border-2 border-indigo-500/50 m-12 rounded-xl pointer-events-none"></div>
                </div>

                {error && (
                    <div className="mt-6 bg-rose-500/10 border border-rose-500/20 p-4 rounded-xl flex items-center gap-3 text-rose-400 text-sm">
                        <i className="fa-solid fa-exclamation-triangle w-6 h-6 flex-shrink-0"  ></i>
                        <p>{error}</p>
                    </div>
                )}

                <div className="mt-8 text-center">
                    <button 
                        onClick={() => navigate('/tech/dashboard')}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold transition-colors border border-slate-700 shadow-sm"
                    >
                        Fermer le Scanner
                    </button>
                </div>
            </div>
        </div>
    );
};

export default QRScannerView;
