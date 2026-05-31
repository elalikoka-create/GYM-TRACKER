<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AttendanceLog extends Model {
    protected $fillable = [
        'user_id','card_uid',
        'access_granted','denial_reason','scanned_at'
    ];
    public function user() { return $this->belongsTo(User::class); }
}