<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Membership extends Model {
    protected $fillable = [
        'user_id','start_date','end_date',
        'price_paid','status','payment_method','notes'
    ];
    protected $casts = ['start_date'=>'date','end_date'=>'date'];

    public function user() { return $this->belongsTo(User::class); }

    public function getDaysLeftAttribute() {
        return max(0, now()->diffInDays($this->end_date, false));
    }
}