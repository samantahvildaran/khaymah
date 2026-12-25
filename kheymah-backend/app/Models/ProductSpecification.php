<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductSpecification extends Model
{
    protected $table = 'product_specification'; // نام جدول واسط در دیتابیس
    protected $guarded = ['id'];

    // اگر لازم است، روابط و متدهای دیگر را اینجا تعریف کنید
}
