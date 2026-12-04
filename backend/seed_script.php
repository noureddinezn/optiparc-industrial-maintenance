<?php
require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$user = \App\Models\User::where('email', 'tech@ocp.com')->first();
if (!$user) {
    echo "User tech@ocp.com not found.\n";
} else {
    $machine1 = \App\Models\Machine::firstOrCreate(['nom' => 'Convoyeur B'], ['emplacement' => 'Ligne de Production 2', 'etat' => 'actif', 'type' => 'moteur']);
    $machine2 = \App\Models\Machine::firstOrCreate(['nom' => 'Moteur Pompe Principal'], ['emplacement' => 'Zone Lavage', 'etat' => 'alerte', 'type' => 'pompe']);
    
    // Create 'en_attente' Urgent
    \App\Models\Intervention::create([
        'machine_id' => $machine1->id,
        'user_id' => $user->id,
        'priorite' => 'Urgent',
        'statut' => 'en_attente',
        'type' => 'corrective',
        'description' => 'Surchauffe détectée, remplacement immédiat du capteur thermique requis.'
    ]);
    
    // Create 'en_attente' Normal
    \App\Models\Intervention::create([
        'machine_id' => $machine2->id,
        'user_id' => $user->id,
        'priorite' => 'Normal',
        'statut' => 'en_attente',
        'type' => 'preventive',
        'description' => 'Graissage des roulements et inspection visuelle.'
    ]);
    
    // Create 'en_cours' Urgent
    \App\Models\Intervention::create([
        'machine_id' => $machine2->id,
        'user_id' => $user->id,
        'priorite' => 'Urgent',
        'statut' => 'en_cours',
        'type' => 'corrective',
        'description' => 'Fuite critique sur le système hydraulique principal en cours de réparation.'
    ]);

    echo "Interventions created for tech@ocp.com.\n";
}
