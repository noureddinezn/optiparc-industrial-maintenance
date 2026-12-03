<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Machine;
use App\Models\Alerte;
use App\Models\Intervention;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function getAdminData()
    {
        return response()->json(\Illuminate\Support\Facades\Cache::remember('dashboard_admin_data', 300, function () {
            // 1. Machine Stats
            $totalMachines = Machine::count();
            $machinesActives = Machine::where('statut', 'actif')->count();
            $machinesMaintenance = Machine::where('statut', 'en_maintenance')->count();
            $machinesPanne = Machine::where('statut', 'en_panne')->count();

            // 2. Alert Stats
            $alertesOuvertes = Alerte::whereIn('statut', ['non_traitee', 'en_cours'])->count();

            // 3. Intervention Stats
            $interventionsEnCours = Intervention::where('statut', 'en_cours')->count();

            // 4. Recent Activity (Latest 5 alerts or interventions)
            $recentAlertes = Alerte::with('machine')->latest()->take(3)->get()->map(function ($alerte) {
                return [
                    'type' => 'alerte',
                    'label' => 'Alerte ' . $alerte->niveau . ' — ' . ($alerte->machine->nom ?? 'Machine Inconnue'),
                    'time' => $alerte->created_at ? $alerte->created_at->diffForHumans() : 'récemment',
                    'color' => $alerte->niveau === 'critique' ? 'bg-rose-500' : 'bg-amber-500'
                ];
            });

            $recentInterventions = Intervention::with('machine')->latest()->take(2)->get()->map(function ($int) {
                return [
                    'type' => 'intervention',
                    'label' => 'Intervention ' . $int->statut . ' — ' . ($int->machine->nom ?? 'Machine Inconnue'),
                    'time' => $int->updated_at ? $int->updated_at->diffForHumans() : 'récemment',
                    'color' => $int->statut === 'terminee' ? 'bg-emerald-500' : 'bg-sky-500'
                ];
            });

            $activiteRecente = $recentAlertes->merge($recentInterventions)->sortByDesc('time')->values();

            // Global Availability calculation
            $tauxDisponibilite = $totalMachines > 0 ? round(($machinesActives / $totalMachines) * 100, 1) : 0;

            return [
                'stats' => [
                    'machines_actives' => $machinesActives,
                    'alertes_ouvertes' => $alertesOuvertes,
                    'interventions_en_cours' => $interventionsEnCours,
                    'derniere_mesure' => 'A l\'instant', 
                ],
                'etat_machines' => [
                    'operationnelles' => $machinesActives,
                    'en_maintenance' => $machinesMaintenance,
                    'hors_service' => $machinesPanne,
                    'total' => $totalMachines,
                    'taux_disponibilite' => $tauxDisponibilite
                ],
                'activite_recente' => $activiteRecente
            ];
        }));
    }

    public function getTechData($userId)
    {
        return response()->json(\Illuminate\Support\Facades\Cache::remember('dashboard_tech_data_' . $userId, 300, function () use ($userId) {
            // 1. Tech's Interventions
            $interventions = Intervention::with('machine')
                ->where('user_id', $userId)
                ->whereIn('statut', ['en_attente', 'en_cours'])
                ->orderByRaw("CASE WHEN priorite = 'Urgent' THEN 0 ELSE 1 END") // Urgent priority first
                ->latest()
                ->get();

            $myInterventionsCount = $interventions->count();
            
            $alertesCritiques = Alerte::where('statut', 'non_traitee')
                ->where('niveau', 'critique')
                ->count();

            $machinesResponsables = Machine::count(); 
            $machinesResponsablesEnAlerte = Machine::withCount(['alertes' => function($q) {
                $q->where('statut', 'non_traitee');
            }])->get()->where('alertes_count', '>', 0)->count();

            return [
                'stats' => [
                    'mesures' => [], // Added to prevent React errors if it expects this property
                    'mes_interventions' => $myInterventionsCount,
                    'alertes_critiques' => $alertesCritiques,
                    'machines_responsabilite' => [
                        'total' => $machinesResponsables,
                        'en_alerte' => $machinesResponsablesEnAlerte
                    ]
                ],
                'interventions_prioritaires' => $interventions
            ];
        }));
    }
}
