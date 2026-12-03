<?php

namespace App\Services;

use App\Models\Mesure;
use App\Models\Regle;
use App\Models\Alerte;

class MesureService
{
    public function getAllMesures()
    {
        return Mesure::with('machine')->latest()->get();
    }

    public function createMesure(array $data)
    {
        $mesure = Mesure::create($data);

        $this->checkRegles($mesure);

        return $mesure;
    }

    protected function checkRegles(Mesure $mesure)
    {
        $regles = Regle::where('machine_id', $mesure->machine_id)->get();
        $machine = $mesure->machine;
        $alerteTriggered = false;

        foreach ($regles as $regle) {
            $type = $regle->type_mesure; // e.g. 'temperature', 'pression', 'vibration'
            $value = $mesure->$type ?? null;

            if ($value !== null) {
                if (($regle->seuil_max !== null && $value > $regle->seuil_max) || 
                    ($regle->seuil_min !== null && $value < $regle->seuil_min)) {
                    
                    Alerte::create([
                        'machine_id' => $machine->id,
                        'mesure_id' => $mesure->id,
                        'niveau' => 'critique',
                        'message' => "Valeur anormale de {$type}: {$value}. Seuil max/min dépassé.",
                        'statut' => 'non_resolu'
                    ]);
                    
                    $alerteTriggered = true;
                }
            }
        }

        if ($alerteTriggered && $machine->statut !== 'en_panne') {
            $machine->update(['statut' => 'en_panne']);
        }
    }

    public function getMesureById($id)
    {
        return Mesure::with('machine')->find($id);
    }

    public function updateMesure($id, array $data)
    {
        $mesure = Mesure::find($id);

        if ($mesure) {
            $mesure->update($data);
        }

        return $mesure;
    }

    public function deleteMesure($id)
    {
        $mesure = Mesure::find($id);

        if ($mesure) {
            $mesure->delete();
            return true;
        }

        return false;
    }

    public function getMesuresByMachine($machineId)
    {
        return Mesure::with('machine')->where('machine_id', $machineId)->latest()->get();
    }
}
