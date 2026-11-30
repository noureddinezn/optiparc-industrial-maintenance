<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Alerte extends Model
{
    use HasFactory;

    protected $fillable = [
        'machine_id',
        'mesure_id',
        'niveau',
        'message',
        'statut'
    ];
    public function machine()
    {
        return $this->belongsTo(Machine::class);
    }
    public function mesure()
    {
        return $this->belongsTo(Mesure::class);
    }
}
