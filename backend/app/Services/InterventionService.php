<?php

namespace App\Services;

use App\Models\Intervention;

class InterventionService
{
    public function getAllInterventions()
    {
        return Intervention::with(['machine', 'user'])->latest()->get();
    }

    public function createIntervention(array $data)
    {
        return Intervention::create($data);
    }

    public function reportFault(array $data)
    {
        $data['statut'] = 'en_attente';
        $data['type'] = $data['type'] ?? 'corrective';
        return Intervention::create($data);
    }

    public function getInterventionById($id)
    {
        return Intervention::with(['machine', 'user'])->find($id);
    }

    public function updateIntervention($id, array $data)
    {
        $intervention = Intervention::find($id);

        if ($intervention) {
            $intervention->update($data);
        }

        return $intervention;
    }

    public function deleteIntervention($id)
    {
        $intervention = Intervention::find($id);

        if ($intervention) {
            $intervention->delete();
            return true;
        }

        return false;
    }

    public function getInterventionsByUser($userId)
    {
        return Intervention::with(['machine'])
            ->where('user_id', $userId)
            ->latest()
            ->get();
    }

    public function changerStatut($id, $statut, $compte_rendu = null)
    {
        $intervention = Intervention::find($id);

        if ($intervention) {
            $data = ['statut' => $statut];
            if ($compte_rendu !== null) {
                $data['compte_rendu'] = $compte_rendu;
            }
            $intervention->update($data);
        }

        return $intervention;
    }
}
