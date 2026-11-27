<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class kategori extends Model
{
    protected $fillable = ['name','deskripsi'];


    public function produk():HasMany{
        return $this->hasMany(Produk::class,'Kategori_id');
    }
}

