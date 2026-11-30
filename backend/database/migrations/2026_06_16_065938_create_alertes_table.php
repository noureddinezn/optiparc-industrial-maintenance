<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('alertes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('machine_id')->constrained('machines')->onDelete('cascade');
            $table->foreignId('mesure_id')->nullable()->constrained('mesures')->onDelete('cascade');
            $table->enum('niveau', ['warning', 'critique']);
            $table->text('message');
            $table->enum('statut', ['non_traitee', 'en_cours', 'resolue'])->default('non_traitee');
            $table->timestamps();

        });
    }

    public function down(): void
    {
        Schema::dropIfExists('alertes');
    }
};
