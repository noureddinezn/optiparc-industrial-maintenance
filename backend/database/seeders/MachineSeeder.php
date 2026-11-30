<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Machine;

class MachineSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $machines = [
            [
                'code_qr' => 'MCH-001',
                'nom' => 'Moteur Pompe Principal',
                'emplacement' => 'Zone Lavage',
                'statut' => 'actif',
                'heures_marche_totales' => 1250.5,
            ],
            [
                'code_qr' => 'MCH-002',
                'nom' => 'Compresseur Air 1',
                'emplacement' => 'Atelier Mécanique',
                'statut' => 'actif',
                'heures_marche_totales' => 3420.0,
            ],
            [
                'code_qr' => 'MCH-003',
                'nom' => 'Convoyeur B',
                'emplacement' => 'Ligne de Production 2',
                'statut' => 'en_panne',
                'heures_marche_totales' => 890.0,
            ],
            [
                'code_qr' => 'MCH-004',
                'nom' => 'Moteur Broyeur',
                'emplacement' => 'Zone Broyage',
                'statut' => 'en_maintenance',
                'heures_marche_totales' => 5600.0,
            ],
            [
                'code_qr' => 'MCH-005',
                'nom' => 'Ventilateur Extraction',
                'emplacement' => 'Toit Usine',
                'statut' => 'actif',
                'heures_marche_totales' => 410.5,
            ],
            [
                'code_qr' => 'MCH-006',
                'nom' => 'Pompe de Refroidissement',
                'emplacement' => 'Zone Thermique',
                'statut' => 'actif',
                'heures_marche_totales' => 150.0,
            ]
        ];

        foreach ($machines as $machine) {
            Machine::create($machine);
        }
    }
}
