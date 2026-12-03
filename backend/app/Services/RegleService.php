
<?php
namespace App\Services;
use App\Models\Regle;

class RegleService {
    public function getAllRegles() { 
        return \Illuminate\Support\Facades\Cache::remember('regles_list', 3600, function () {
            return Regle::all();
        });
    }

    public function createRegle(array $data) { return Regle::create($data); }

    public function getRegleById($id) { return Regle::find($id); }

    public function updateRegle($id, array $data) {
        $regle = Regle::find($id);
        if($regle) $regle->update($data);
        return $regle;
    }

    public function deleteRegle($id) {
        $regle = Regle::find($id);
        return $regle ? $regle->delete() : false;
    }
}
