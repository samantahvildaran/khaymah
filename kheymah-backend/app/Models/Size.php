<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Size extends Model
{
    protected $guarded = ['id'];

    public function sizeType()
    {
        return $this->belongsTo(SizeType::class, 'size_type_id');
    }

    /**
     * The products that belong to the size.
     */
    public function products()
    {
        return $this->belongsToMany(Product::class, 'product_size', 'size_id', 'product_id');
    }
}
