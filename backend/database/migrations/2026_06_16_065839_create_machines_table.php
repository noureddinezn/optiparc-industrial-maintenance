<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('machines', function (Blueprint $table) {
            $table->id();
            $table->string('code_qr')->unique();
            $table->string('nom');
            $table->string('emplacement')->nullable();
            $table->string('statut')->default('actif');
            $table->float('heures_marche_totales')->default(0);
            $table->timestamps();

        });
    }
    public function down(): void
    {
        Schema::dropIfExists('machines');
    }
};
