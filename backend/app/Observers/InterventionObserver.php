<?php

namespace App\Observers;

use App\Models\Intervention;
use Illuminate\Support\Facades\Cache;

class InterventionObserver
{
    public function created(Intervention $intervention) { static::clearCache($intervention); }
    public function updated(Intervention $intervention) { static::clearCache($intervention); }
    public function deleted(Intervention $intervention) { static::clearCache($intervention); }

    public static function clearCache(Intervention $intervention)
    {
        Cache::forget('dashboard_admin_data');
        if ($intervention->user_id) {
            Cache::forget('dashboard_tech_data_' . $intervention->user_id);
        }
    }
}
