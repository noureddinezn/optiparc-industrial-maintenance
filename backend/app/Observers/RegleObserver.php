<?php

namespace App\Observers;

use App\Models\Regle;
use Illuminate\Support\Facades\Cache;

class RegleObserver
{
    public function created(Regle $regle) { static::clearCache(); }
    public function updated(Regle $regle) { static::clearCache(); }
    public function deleted(Regle $regle) { static::clearCache(); }

    public static function clearCache()
    {
        Cache::forget('regles_list');
    }
}
