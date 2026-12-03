<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\InterventionRequest;
use App\Services\InterventionService;
use Illuminate\Http\Request;

class InterventionController extends Controller
{
    protected $interventionService;

    public function __construct(InterventionService $interventionService)
    {
        $this->interventionService = $interventionService;
    }

    public function index()
    {
        return response()->json($this->interventionService->getAllInterventions(), 200);
    }

    public function store(InterventionRequest $request)
    {
        return response()->json($this->interventionService->createIntervention($request->validated()), 201);
    }

    public function reportFault(InterventionRequest $request)
    {
        return response()->json($this->interventionService->reportFault($request->validated()), 201);
    }

    public function show($id)
    {
        $intervention = $this->interventionService->getInterventionById($id);

        if (!$intervention) {
            return response()->json(['message' => 'Intervention non trouvée'], 404);
        }

        return response()->json($intervention, 200);
    }

    public function update(InterventionRequest $request, $id)
    {
        $intervention = $this->interventionService->updateIntervention($id, $request->validated());

        if (!$intervention) {
            return response()->json(['message' => 'Intervention non trouvée'], 404);
        }

        return response()->json($intervention, 200);
    }

    public function destroy($id)
    {
        $deleted = $this->interventionService->deleteIntervention($id);

        if (!$deleted) {
            return response()->json(['message' => 'Intervention non trouvée'], 404);
        }

        return response()->json(['message' => 'Intervention supprimée avec succès'], 200);
    }

    public function mesInterventions($userId)
    {
        $interventions = $this->interventionService->getInterventionsByUser($userId);
        return response()->json($interventions, 200);
    }

    public function changerStatut(Request $request, $id)
    {
        $validated = $request->validate([
            'statut' => 'required|in:en_attente,en_cours,terminee',
            'compte_rendu' => 'required_if:statut,terminee|string|nullable'
        ]);

        $intervention = $this->interventionService->changerStatut($id, $validated['statut'], $validated['compte_rendu'] ?? null);

        if (!$intervention) {
            return response()->json(['message' => 'Intervention non trouvée'], 404);
        }

        return response()->json($intervention, 200);
    }
}
