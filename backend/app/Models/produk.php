<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class produk extends Model
{
    protected $fillable = [
       'name', 'kategori_id', 'brand_id', 'harga','status','stok', 'batas_stok','gambar','sku','grade','deskripsi'
    ];

    public function kategori(): BelongsTo{
        return $this->belongsTo(Kategori::class, 'kategori_id');
    }
    public function brand(): BelongsTo{
        return $this->belongsTo(Brand::class, 'brand_id');
    }
}

