<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\MesureRequest;
use App\Services\MesureService;

class MesureController extends Controller
{
    protected $mesureService;

    public function __construct(MesureService $mesureService)
    {
        $this->mesureService = $mesureService;
    }

    public function index()
    {
        return response()->json($this->mesureService->getAllMesures(), 200);
    }

    public function store(MesureRequest $request)
    {
        return response()->json($this->mesureService->createMesure($request->validated()), 201);
    }

    public function show($id)
    {
        $mesure = $this->mesureService->getMesureById($id);

        if (!$mesure) {
            return response()->json(['message' => 'Mesure non trouvée'], 404);
        }

        return response()->json($mesure, 200);
    }

    public function update(MesureRequest $request, $id)
    {
        $mesure = $this->mesureService->updateMesure($id, $request->validated());

        if (!$mesure) {
            return response()->json(['message' => 'Mesure non trouvée'], 404);
        }

        return response()->json($mesure, 200);
    }

    public function destroy($id)
    {
        $deleted = $this->mesureService->deleteMesure($id);

        if (!$deleted) {
            return response()->json(['message' => 'Mesure non trouvée'], 404);
        }

        return response()->json(['message' => 'Mesure supprimée avec succès'], 200);
    }

    public function mesuresParMachine($machineId)
    {
        $mesures = $this->mesureService->getMesuresByMachine($machineId);
        return response()->json($mesures, 200);
    }
}
