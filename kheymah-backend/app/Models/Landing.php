<?php

namespace App\Models;

use App\Traits\Languageable;
use Cviebrock\EloquentSluggable\Sluggable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Landing extends Model
{
    use HasFactory,Sluggable,Languageable;

    protected $guarded = [];
    public function sluggable() : array
    {
        return [
            'slug' => [
                'source' => 'slug',
            ],
        ];
    }
    public function getRouteKeyName()
    {
        return 'slug';
    }

    public function projectCategory(){
        return $this->belongsTo(ProjectCategory::class);
    }
    public function isPublished()
    {
        return $this->published;
    }

    public function attributes()
    {
        return $this->hasMany(LandingAttribute::class);
    }
}
