<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        \App\Models\Machine::observe(\App\Observers\MachineObserver::class);
        \App\Models\Alerte::observe(\App\Observers\AlerteObserver::class);
        \App\Models\Intervention::observe(\App\Observers\InterventionObserver::class);
        \App\Models\Regle::observe(\App\Observers\RegleObserver::class);
    }
}
