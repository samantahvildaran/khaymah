<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Campaign extends Model
{
    use HasFactory;
    protected $fillable = ['name','points','calculation_type','value', 'discount_id'];

    public function discount()
    {
        return $this->belongsTo(Discount::class);
    }
    public function loyaltyPoint()
    {
        return $this->hasOne(LoyaltyPoint::class);
    }
}
