<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Supplement extends Model {
    protected $fillable = [
        'name','description','benefits',
        'recommended_for','price','image','match_percentage'
    ];
}