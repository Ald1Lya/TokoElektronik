<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class beranda extends Model
{
    protected $fillable = [
        'bannerjudul', 'bannerparagraf', 'gambar', 'background', 'sistemgrading1','sistemgrading2','sistemgrading3','testimoni1','testimoni2','testimoni3' 
    ];

    //bagian ini agar array 3 foto otomatis tersimpan sebagai JSON
    protected $casts = [
        'gambar' => 'array',
    ];
}
  
