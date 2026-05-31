<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RfidCard extends Model {
    protected $fillable = ['user_id','card_uid','issued_at','is_active'];
    public function user() { return $this->belongsTo(User::class); }
}