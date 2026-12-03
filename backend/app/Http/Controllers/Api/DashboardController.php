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
