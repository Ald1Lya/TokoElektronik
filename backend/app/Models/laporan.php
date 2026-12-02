<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class laporan extends Model
{
    protected $fillable = [
        'tanggal', 'total_pesanan', 'total_omzet',
    ];
}
