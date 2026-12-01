<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Mesure extends Model
{
    use HasFactory;
    protected $fillable = [
        'machine_id',
        'temperature',
        'vibration'
    ];
    public function machine(){
        return $this->belongsTo(Machine::class);
    }
    public function alertes(){
        return $this->hasMany(Alerte::class);
    }
}
