<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GymNotification extends Model {
    protected $table    = 'notifications';
    protected $fillable = ['user_id','title','message','is_read','type'];
    public function user() { return $this->belongsTo(User::class); }
}