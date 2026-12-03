<?php
namespace App\Services;
use App\Models\Machine;

class MachineService {
    public function getAllMachines(){
        return \Illuminate\Support\Facades\Cache::remember('machines_list_all', 300, function () {
            return Machine::with(['alertes', 'interventions'])->get();
        });
    }
    public function createMachine(array $data){
        return Machine::create($data);
    }
    public function getMachineById($id){
        return Machine::find($id);
    }
    public function updateMachine($id, array $data){
        $machine = Machine::find($id);
        if($machine){
            $machine->update($data);
        }
        return $machine;
    }
    public function deleteMachine($id){
        $machine = Machine::find($id);
            if($machine){
                $machine->delete();
                return true;
            }
            return false;

    }
    public function getMachineByQr($code_qr){
        return Machine::with(['alertes', 'interventions'])->where('code_qr', $code_qr)->first();
    }
    public function getStats()
    {
        return [
            'total' => Machine::count(),
            'actifs' => Machine::where('statut', 'actif')->count(),
            'en_panne' => Machine::where('statut', 'en_panne')->count(),
            'en_maintenance' => Machine::where('statut', 'en_maintenance')->count()
        ];
    }
    public function getMachineDetails($id)
    {
        return Machine::with([
            'mesures' => function($query) {
                $query->latest()->take(10);
            },
            'alertes' => function($query) {
                $query->where('statut', '!=', 'resolue')->latest();
            },
            'interventions' => function($query) {
                $query->latest()->take(5);
            },
            'regles'
        ])->find($id);
    }
}
