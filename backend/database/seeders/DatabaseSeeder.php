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
