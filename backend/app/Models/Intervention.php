<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Intervention extends Model
{
    use HasFactory;
    protected $fillable= [
        'machine_id',
        'user_id',
        'type',
        'description',
        'statut',
        'date_intervention',
        'priorite',
        'compte_rendu'
    ];
    public function user(){
        return $this->belongsTo(User::class);
    }
    public function machine(){
        return $this->belongsTo(Machine::class);
    }
}
