<?php

namespace App\Observers;

use App\Models\Machine;
use Illuminate\Support\Facades\Cache;

class MachineObserver
{
    public function created(Machine $machine) { static::clearCache(); }
    public function updated(Machine $machine) { static::clearCache(); }
    public function deleted(Machine $machine) { static::clearCache(); }

    public static function clearCache()
    {
        Cache::forget('dashboard_admin_data');
        for ($i = 1; $i <= 50; $i++) {
            Cache::forget('machines_list_page_' . $i);
        }
    }
}
