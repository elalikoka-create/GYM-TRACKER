<?php
namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceLog;
use App\Models\RfidCard;
use App\Models\User;
use Illuminate\Http\Request;

class AttendanceController extends Controller {
    public function check(Request $request) {
        $request->validate(['card_uid' => 'required|string']);

        $card = RfidCard::where('card_uid', $request->card_uid)
                        ->where('is_active', true)
                        ->with('user')
                        ->first();

        if (!$card) {
            return response()->json([
                'access'    => false,
                'reason'    => 'Carte non enregistrée',
                'days_left' => 0,
            ], 404);
        }

        $membership = $card->user->activeMembership();
        $granted    = (bool) $membership;
        $daysLeft   = $membership ? now()->diffInDays($membership->end_date) : 0;

        AttendanceLog::create([
            'user_id'        => $card->user_id,
            'card_uid'       => $request->card_uid,
            'access_granted' => $granted,
            'denial_reason'  => $granted ? null : 'Abonnement expiré',
        ]);

        return response()->json([
            'access'      => $granted,
            'member_name' => $card->user->name,
            'days_left'   => $daysLeft,
            'reason'      => $granted ? 'Abonnement valide' : 'Abonnement expiré',
        ]);
    }

    public function logs(Request $request) {
        $logs = AttendanceLog::with('user:id,name,photo')
            ->orderByDesc('scanned_at')
            ->paginate(50);
        return response()->json($logs);
    }

    public function assignCard(Request $request) {
        $request->validate([
            'user_id'  => 'required|exists:users,id',
            'card_uid' => 'required|unique:rfid_cards,card_uid',
        ]);
        $card = RfidCard::create([
            'user_id'   => $request->user_id,
            'card_uid'  => strtoupper($request->card_uid),
            'is_active' => true,
        ]);
        return response()->json($card, 201);
    }
}