<?php

namespace App\Observers;

use App\Models\Alerte;
use Illuminate\Support\Facades\Cache;

class AlerteObserver
{
    public function created(Alerte $alerte) { static::clearCache(); }
    public function updated(Alerte $alerte) { static::clearCache(); }
    public function deleted(Alerte $alerte) { static::clearCache(); }

    public static function clearCache()
    {
        Cache::forget('dashboard_admin_data');
    }
}
