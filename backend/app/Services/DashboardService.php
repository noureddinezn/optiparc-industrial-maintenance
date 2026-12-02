<?php

namespace App\Services;

use App\Models\Machine;
use App\Models\Alerte;
use App\Models\Intervention;

class DashboardService
{
    public function getAdminData()
    {
        $stats = [
            'machines_actives' => Machine::where('statut', 'actif')->count(),
            'alertes_ouvertes' => Alerte::where('statut', 'non_resolu')->count(),
            'interventions_cours' => Intervention::where('statut', 'en_cours')->count(),
            'total_machines' => Machine::count()
        ];

        $alertes_recentes = Alerte::with(['machine', 'mesure'])
            ->where('statut', 'non_resolu')
            ->latest()
            ->take(5)
            ->get();

        $interventions_recentes = Intervention::with(['machine', 'user'])
            ->latest()
            ->take(5)
            ->get();

        return [
            'stats' => $stats,
            'alertes_recentes' => $alertes_recentes,
            'interventions_recentes' => $interventions_recentes
        ];
    }

    public function getTechData($userId)
    {
        $stats = [
            'interventions_jour' => Intervention::where('user_id', $userId)
                ->whereDate('date_intervention', today())
                ->count(),
            'alertes_critiques' => Alerte::where('statut', 'non_resolu')
                ->where('niveau', 'critique')
                ->count(),
            'machines_responsabilite' => Machine::count()
        ];

        $interventions = Intervention::with('machine')
            ->where('user_id', $userId)
            ->whereIn('statut', ['en_attente', 'en_cours'])
            ->latest()
            ->take(10)
            ->get();

        return [
            'stats' => $stats,
            'interventions' => $interventions
        ];
    }
}
