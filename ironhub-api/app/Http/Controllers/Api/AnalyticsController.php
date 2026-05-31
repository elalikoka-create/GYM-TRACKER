<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Payment;
use App\Models\AttendanceLog;
use App\Models\Membership;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller {
    public function dashboard() {
        return response()->json([
            'total_members'      => User::where('role','member')->count(),
            'active_members'     => Membership::where('status','active')->count(),
            'expiring_soon'      => Membership::where('status','active')
                                     ->whereBetween('end_date',[now(),now()->addDays(5)])
                                     ->count(),
            'revenue_this_month' => Payment::whereMonth('payment_date', now()->month)
                                     ->sum('amount'),
            'attendance_today'   => AttendanceLog::whereDate('scanned_at', today())
                                     ->where('access_granted', true)->count(),
            'new_members_month'  => User::where('role','member')
                                     ->whereMonth('created_at', now()->month)->count(),
        ]);
    }

    public function revenue() {
        $data = Payment::select(
                DB::raw('MONTH(payment_date) as month'),
                DB::raw('YEAR(payment_date) as year'),
                DB::raw('SUM(amount) as total')
            )
            ->whereYear('payment_date', now()->year)
            ->groupBy('year','month')
            ->orderBy('month')
            ->get();
        return response()->json($data);
    }

    public function peakHours() {
        $data = AttendanceLog::select(
                DB::raw('HOUR(scanned_at) as hour'),
                DB::raw('COUNT(*) as count')
            )
            ->where('access_granted', true)
            ->groupBy('hour')
            ->orderBy('hour')
            ->get();
        return response()->json($data);
    }
}