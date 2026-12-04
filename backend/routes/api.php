<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\MachineController;
use App\Http\Controllers\Api\MesureController;
use App\Http\Controllers\Api\InterventionController;
use App\Http\Controllers\Api\AlerteController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    // Admin Only Routes
    Route::middleware('admin')->group(function () {
        Route::get('/admin/dashboard-data', [DashboardController::class, 'getAdminData']);
        
        // Admin Machine Management
        Route::post('/machines', [MachineController::class, 'store']);
        Route::put('/machines/{machine}', [MachineController::class, 'update']);
        Route::delete('/machines/{machine}', [MachineController::class, 'destroy']);
        
        // Admin User (Technicians) Management
        Route::apiResource('users', UserController::class);
    });

    // Shared / Tech Routes
    Route::get('/tech/dashboard-data/{userId}', [DashboardController::class, 'getTechData']);
    
    Route::get('/machines/stats', [MachineController::class, 'getStats']);
    Route::get('/machines/qr/{code_qr}', [MachineController::class, 'scanQR']);
    Route::get('/machines/{id}/details', [MachineController::class, 'getMachineDetails']);
    Route::post('/machines/{id}/telemetry', [MachineController::class, 'recordTelemetry']);
    Route::post('/machines/{id}/faults', [MachineController::class, 'reportFault']);
    
    Route::get('/mesures/machine/{machineId}', [MesureController::class, 'mesuresParMachine']);
    
    Route::get('/interventions/technicien/{userId}', [InterventionController::class, 'mesInterventions']);
    Route::patch('/interventions/{id}/statut', [InterventionController::class, 'changerStatut']);
    
    Route::get('/alertes/non-resolues', [AlerteController::class, 'alertesNonResolues']);
    Route::patch('/alertes/{id}/resoudre', [AlerteController::class, 'marquerCommeResolu']);
    
    Route::get('/machines', [MachineController::class, 'index']);
    Route::get('/machines/{machine}', [MachineController::class, 'show']);
    
    Route::apiResource('mesures', MesureController::class);
    Route::apiResource('interventions', InterventionController::class);
    Route::apiResource('alertes', AlerteController::class);
    Route::apiResource('regles', \App\Http\Controllers\Api\ReglesController::class);
});
