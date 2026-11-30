<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Machine extends Model
{
    use HasFactory;

    protected $fillable = [
        'code_qr',
        'nom',
        'emplacement',
        'statut',
        'heures_marche_totales'
    ];

    public function mesures()
    {
        return $this->hasMany(Mesure::class);
    }

    public function interventions()
    {
        return $this->hasMany(Intervention::class);
    }

    public function regles()
    {
        return $this->hasMany(Regle::class);
    }

    public function alertes()
    {
        return $this->hasMany(Alerte::class);
    }
}
