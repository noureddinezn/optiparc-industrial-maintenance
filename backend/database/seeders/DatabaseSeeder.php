<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Machine;
use App\Models\Regle;
use App\Models\Mesure;
use App\Models\Alerte;
use App\Models\Intervention;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // ── Users ──
        $admin = User::firstOrCreate(
            ['email' => 'admin@ocp.com'],
            ['name' => 'Admin Systeme', 'password' => bcrypt('password'), 'role' => 'admin']
        );

        $tech1 = User::firstOrCreate(
            ['email' => 'tech@ocp.com'],
            ['name' => 'Ahmed Bennani', 'password' => bcrypt('password'), 'role' => 'technicien']
        );

        $tech2 = User::firstOrCreate(
            ['email' => 'tech2@ocp.com'],
            ['name' => 'Fatima Zahra', 'password' => bcrypt('password'), 'role' => 'technicien']
        );

        // ── Machines ──
        $this->call(MachineSeeder::class);
        $machines = Machine::all();

        // ── Regles (thresholds per machine) ──
        foreach ($machines as $machine) {
            Regle::firstOrCreate(
                ['machine_id' => $machine->id, 'type_mesure' => 'temperature'],
                ['seuil_min' => 10, 'seuil_max' => 85]
            );
            Regle::firstOrCreate(
                ['machine_id' => $machine->id, 'type_mesure' => 'vibration'],
                ['seuil_min' => 0, 'seuil_max' => 40]
            );
            Regle::firstOrCreate(
                ['machine_id' => $machine->id, 'type_mesure' => 'darat'],
                ['seuil_min' => 1400, 'seuil_max' => 1600]
            );
        }

        // ── Mesures ──
        $mesuresData = [
            ['machine_id' => 1, 'temperature' => 72.5, 'vibration' => 12.3, 'darat' => 1500],
            ['machine_id' => 1, 'temperature' => 74.0, 'vibration' => 13.1, 'darat' => 1480],
            ['machine_id' => 2, 'temperature' => 65.0, 'vibration' => 8.5, 'darat' => 1450],
            ['machine_id' => 2, 'temperature' => 68.2, 'vibration' => 9.0, 'darat' => 1520],
            ['machine_id' => 3, 'temperature' => 91.0, 'vibration' => 45.2, 'darat' => 1350],
            ['machine_id' => 3, 'temperature' => 88.5, 'vibration' => 42.0, 'darat' => 1390],
            ['machine_id' => 4, 'temperature' => 55.0, 'vibration' => 22.0, 'darat' => 1550],
            ['machine_id' => 5, 'temperature' => 42.0, 'vibration' => 5.5, 'darat' => 1490],
            ['machine_id' => 6, 'temperature' => 38.0, 'vibration' => 4.0, 'darat' => 1500],
            ['machine_id' => 6, 'temperature' => 40.0, 'vibration' => 4.5, 'darat' => 1510],
        ];
        foreach ($mesuresData as $m) {
            Mesure::create($m);
        }

        // ── Alertes ──
        $alertesData = [
            ['machine_id' => 3, 'mesure_id' => 5, 'niveau' => 'critique', 'message' => 'Température critique dépassée — seuil 85°C atteint (91°C)', 'statut' => 'non_traitee'],
            ['machine_id' => 3, 'mesure_id' => 5, 'niveau' => 'critique', 'message' => 'Vibration excessive détectée — seuil 40 dépassé (45.2)', 'statut' => 'non_traitee'],
            ['machine_id' => 1, 'mesure_id' => 2, 'niveau' => 'warning', 'message' => 'Température approche du seuil critique — 74°C sur 85°C max', 'statut' => 'non_traitee'],
            ['machine_id' => 4, 'mesure_id' => 7, 'niveau' => 'warning', 'message' => 'Maintenance préventive en retard de 3 jours', 'statut' => 'en_cours'],
            ['machine_id' => 2, 'mesure_id' => 4, 'niveau' => 'warning', 'message' => 'Légère hausse de vibration détectée', 'statut' => 'resolue'],
            ['machine_id' => 5, 'mesure_id' => 8, 'niveau' => 'warning', 'message' => 'Contrôle de routine effectué — RAS', 'statut' => 'resolue'],
        ];
        foreach ($alertesData as $a) {
            Alerte::create($a);
        }

        // ── Interventions ──
        $interventionsData = [
            ['machine_id' => 3, 'user_id' => $tech1->id, 'type' => 'corrective', 'description' => 'Remplacement du roulement principal suite à surchauffe', 'statut' => 'en_attente'],
            ['machine_id' => 3, 'user_id' => $tech1->id, 'type' => 'corrective', 'description' => 'Diagnostic vibrations excessives sur convoyeur', 'statut' => 'en_cours'],
            ['machine_id' => 4, 'user_id' => $tech2->id, 'type' => 'preventive', 'description' => 'Graissage des roulements et vérification courroies', 'statut' => 'en_cours'],
            ['machine_id' => 1, 'user_id' => $tech1->id, 'type' => 'preventive', 'description' => 'Contrôle mensuel pompe principale', 'statut' => 'terminee'],
            ['machine_id' => 2, 'user_id' => $tech2->id, 'type' => 'corrective', 'description' => 'Réparation fuite compresseur', 'statut' => 'terminee'],
            ['machine_id' => 5, 'user_id' => $tech1->id, 'type' => 'preventive', 'description' => 'Nettoyage des filtres ventilateur', 'statut' => 'terminee'],
        ];
        foreach ($interventionsData as $i) {
            Intervention::create($i);
        }
    }
}
