<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Membership;
use App\Models\Payment;
use Illuminate\Http\Request;
use Carbon\Carbon;

class MembershipController extends Controller {
    public function store(Request $request) {
        $request->validate([
            'user_id'        => 'required|exists:users,id',
            'payment_method' => 'required|in:cash,card,virement',
            'price_paid'     => 'required|numeric',
        ]);

        $start = Carbon::today();
        $end   = $start->copy()->addDays(29);

        Membership::where('user_id', $request->user_id)
                  ->where('status', 'active')
                  ->update(['status' => 'expired']);

        $membership = Membership::create([
            'user_id'        => $request->user_id,
            'start_date'     => $start,
            'end_date'       => $end,
            'price_paid'     => $request->price_paid,
            'payment_method' => $request->payment_method,
            'notes'          => $request->notes,
            'status'         => 'active',
        ]);

        Payment::create([
            'user_id'        => $request->user_id,
            'amount'         => $request->price_paid,
            'payment_date'   => $start,
            'payment_method' => $request->payment_method,
            'membership_id'  => $membership->id,
        ]);

        return response()->json($membership->load('user'), 201);
    }

    public function status() {
        $user       = auth()->user();
        $membership = $user->activeMembership();
        return response()->json([
            'has_membership' => (bool) $membership,
            'status'         => $membership?->status ?? 'none',
            'days_left'      => $membership?->days_left ?? 0,
            'end_date'       => $membership?->end_date,
            'start_date'     => $membership?->start_date,
        ]);
    }

    public function expireOld() {
        $count = Membership::where('status','active')
            ->where('end_date','<', now()->toDateString())
            ->update(['status' => 'expired']);
        return response()->json(['expired' => $count]);
    }
}