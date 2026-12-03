<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\MachineRequest;
use App\Services\MachineService;

class MachineController extends Controller
{
    protected $machineService;

    public function __construct(MachineService $machineService)
    {
        $this->machineService = $machineService;
    }

    public function index()
    {
        return response()->json($this->machineService->getAllMachines(), 200);
    }

    public function store(MachineRequest $request)
    {
        return response()->json($this->machineService->createMachine($request->validated()), 201);
    }

    public function show($id)
    {
        $machine = $this->machineService->getMachineById($id);

        if (!$machine) {
            return response()->json(['message' => 'Machine non trouvée'], 404);
        }

        return response()->json($machine, 200);
    }

    public function update(MachineRequest $request, $id)
    {
        $machine = $this->machineService->updateMachine($id, $request->validated());

        if (!$machine) {
            return response()->json(['message' => 'Machine non trouvée'], 404);
        }

        return response()->json($machine, 200);
    }

    public function destroy($id)
    {
        $deleted = $this->machineService->deleteMachine($id);

        if (!$deleted) {
            return response()->json(['message' => 'Machine non trouvée'], 404);
        }

        return response()->json(['message' => 'Machine supprimée avec succès'], 200);
    }

    public function scanQR($code_qr)
    {
        $machine = $this->machineService->getMachineByQR($code_qr);

        if (!$machine) {
            return response()->json(['message' => 'Machine non trouvée via ce QR Code'], 404);
        }

        return response()->json($machine, 200);
    }

    public function getStats()
    {
        return response()->json($this->machineService->getStats(), 200);
    }

    public function getMachineDetails($id)
    {
        $machine = $this->machineService->getMachineDetails($id);

        if (!$machine) {
            return response()->json(['message' => 'Machine non trouvée'], 404);
        }

        return response()->json($machine, 200);
    }
}
