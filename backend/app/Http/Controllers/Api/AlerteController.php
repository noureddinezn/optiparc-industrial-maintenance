<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\AlerteRequest;
use App\Services\AlerteService;

class AlerteController extends Controller
{
    protected $alerteService;

    public function __construct(AlerteService $alerteService)
    {
        $this->alerteService = $alerteService;
    }

    public function index()
    {
        return response()->json($this->alerteService->getAllAlertes(), 200);
    }

    public function store(AlerteRequest $request)
    {
        return response()->json($this->alerteService->createAlerte($request->validated()), 201);
    }

    public function show($id)
    {
        $alerte = $this->alerteService->getAlerteById($id);

        if (!$alerte) {
            return response()->json(['message' => 'Alerte non trouvée'], 404);
        }

        return response()->json($alerte, 200);
    }

    public function update(AlerteRequest $request, $id)
    {
        $alerte = $this->alerteService->updateAlerte($id, $request->validated());

        if (!$alerte) {
            return response()->json(['message' => 'Alerte non trouvée'], 404);
        }

        return response()->json($alerte, 200);
    }

    public function destroy($id)
    {
        $deleted = $this->alerteService->deleteAlerte($id);

        if (!$deleted) {
            return response()->json(['message' => 'Alerte non trouvée'], 404);
        }

        return response()->json(['message' => 'Alerte supprimée avec succès'], 200);
    }

    public function alertesNonResolues()
    {
        $alertes = $this->alerteService->getAlertesNonResolues();
        return response()->json($alertes, 200);
    }

    public function marquerCommeResolu($id)
    {
        $alerte = $this->alerteService->marquerCommeResolu($id);

        if (!$alerte) {
            return response()->json(['message' => 'Alerte non trouvée'], 404);
        }

        return response()->json([
            'message' => 'Alerte marquée comme résolue',
            'alerte' => $alerte
        ], 200);
    }
}
