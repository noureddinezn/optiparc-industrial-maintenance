<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegleRequest;
use App\Services\RegleService;

class ReglesController extends Controller
{
    protected $regleService;

    public function __construct(RegleService $regleService)
    {
        $this->regleService = $regleService;
    }

    public function index() {
        return response()->json($this->regleService->getAllRegles(), 200);
    }

    public function store(RegleRequest $request) {
        return response()->json($this->regleService->createRegle($request->validated()), 201);
    }

    public function show($id) {
        $regle = $this->regleService->getRegleById($id);
        return $regle ? response()->json($regle, 200) : response()->json(['message' => 'Règle non trouvée'], 404);
    }

    public function update(RegleRequest $request, $id) {
        $regle = $this->regleService->updateRegle($id, $request->validated());
        return $regle ? response()->json($regle, 200) : response()->json(['message' => 'Règle non trouvée'], 404);
    }

    public function destroy($id) {
        return $this->regleService->deleteRegle($id)
            ? response()->json(['message' => 'Règle supprimée'], 200)
            : response()->json(['message' => 'Règle non trouvée'], 404);
    }
}
