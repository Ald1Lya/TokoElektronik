<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class pemesanan extends Model
{
    protected $fillable = [
        'user_id','produk_id','opsi','status','no_admin','gambar1', 'gambar2','gambar3','nohp'
    ];

    public function user(): BelongsTo{
        return $this->belongsTo(User::class, 'user_id');
    }
    public function produk(): BelongsTo{
        return $this->belongsTo(Produk::class, 'produk_id');
    }

}

