<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Regle extends Model
{
   use HasFactory;

    protected $fillable = [
        'machine_id',
        'type_mesure',
        'seuil_min',
        'seuil_max'
    ];
    public function machine()
    {
        return $this->belongsTo(Machine::class);
    }
}
