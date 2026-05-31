<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Exercise extends Model {
    protected $fillable = [
        'name','muscle_group','difficulty',
        'description','video_url','equipment',
        'sets','reps','rest_time'
    ];
}