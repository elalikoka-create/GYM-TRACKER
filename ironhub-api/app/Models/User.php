<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Tymon\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject {
    protected $fillable = ['name','email','password','phone','photo','role'];
    protected $hidden   = ['password'];

    public function getJWTIdentifier() { return $this->getKey(); }
    public function getJWTCustomClaims() { return []; }

    public function memberships()    { return $this->hasMany(Membership::class); }
    public function rfidCards()      { return $this->hasMany(RfidCard::class); }
    public function attendanceLogs() { return $this->hasMany(AttendanceLog::class); }
    public function payments()       { return $this->hasMany(Payment::class); }
    public function notifications()  { return $this->hasMany(GymNotification::class); }

    public function activeMembership() {
        return $this->memberships()
            ->where('status', 'active')
            ->where('end_date', '>=', now()->toDateString())
            ->latest()->first();
    }
}