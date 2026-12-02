<?php

namespace App\Services;

use App\Models\Alerte;

class AlerteService
{
    public function getAllAlertes()
    {
        return Alerte::with('machine')->latest()->get();
    }

    public function createAlerte(array $data)
    {
        return Alerte::create($data);
    }

    public function getAlerteById($id)
    {
        return Alerte::with(['machine', 'mesure'])->find($id);
    }

    public function updateAlerte($id, array $data)
    {
        $alerte = Alerte::find($id);

        if ($alerte) {
            $alerte->update($data);
        }

        return $alerte;
    }

    public function deleteAlerte($id)
    {
        $alerte = Alerte::find($id);

        if ($alerte) {
            $alerte->delete();
            return true;
        }

        return false;
    }

    public function getAlertesNonResolues()
    {
        return Alerte::with('machine')
            ->where('statut', 'non_resolu')
            ->latest()
            ->get();
    }

    public function marquerCommeResolu($id)
    {
        $alerte = Alerte::find($id);

        if ($alerte) {
            $alerte->update(['statut' => 'resolu']);
        }

        return $alerte;
    }
}
